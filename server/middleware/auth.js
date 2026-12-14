// Middleware bảo vệ các API quản trị bằng mã bí mật từ biến môi trường
export function requireAdmin(req, res, next) {
  const configuredSecret = process.env.ADMIN_SECRET;
  if (!configuredSecret) {
    return res.status(503).json({
      ok: false,
      error: 'Máy chủ chưa cấu hình ADMIN_SECRET trong file .env.',
    });
  }

  const headerSecret =
    req.headers['x-admin-secret'] ||
    (req.headers.authorization?.startsWith('Bearer ')
      ? req.headers.authorization.slice(7).trim()
      : '');

  if (!headerSecret || headerSecret !== configuredSecret) {
    return res.status(401).json({
      ok: false,
      error: 'Không có quyền truy cập. Vui lòng nhập đúng mã quản trị.',
    });
  }

  return next();
}
