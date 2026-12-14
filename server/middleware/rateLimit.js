// Bộ giới hạn tần suất request cơ bản theo IP để chống spam và bảo vệ API
const buckets = new Map();

export function createRateLimiter({ windowMs = 60_000, maxRequests = 20, message } = {}) {
  return (req, res, next) => {
    const ip = req.ip || req.socket?.remoteAddress || 'unknown';
    const key = `${req.baseUrl}:${ip}`;
    const now = Date.now();

    const record = buckets.get(key);
    if (!record || now - record.windowStart > windowMs) {
      buckets.set(key, { windowStart: now, count: 1 });
      return next();
    }

    if (record.count >= maxRequests) {
      return res.status(429).json({
        ok: false,
        error: message || 'Bạn thao tác quá nhanh. Vui lòng thử lại sau ít phút.',
      });
    }

    record.count += 1;
    return next();
  };
}
