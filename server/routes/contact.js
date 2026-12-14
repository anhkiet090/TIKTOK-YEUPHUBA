import { Router } from 'express';
import { readStore, writeStore, sanitizeText } from '../data/db.js';
import { createRateLimiter } from '../middleware/rateLimit.js';

const router = Router();

const contactLimiter = createRateLimiter({
  windowMs: 10 * 60_000,
  maxRequests: 5,
  message: 'Bạn đã gửi quá nhiều yêu cầu liên hệ. Vui lòng thử lại sau 10 phút.',
});

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

router.post('/', contactLimiter, async (req, res, next) => {
  try {
    const { name, email, subject, message, website } = req.body || {};

    // Bẫy chống spam cơ bản (honeypot field ẩn trên giao diện)
    if (website) {
      return res.status(400).json({
        ok: false,
        error: 'Yêu cầu không hợp lệ.',
      });
    }

    const cleanName = sanitizeText(name, 120);
    const cleanEmail = sanitizeText(email, 160);
    const cleanSubject = sanitizeText(subject, 200);
    const cleanMessage = sanitizeText(message, 3000);

    if (cleanName.length < 2) {
      return res.status(400).json({ ok: false, error: 'Vui lòng nhập họ tên hợp lệ (ít nhất 2 ký tự).' });
    }
    if (!EMAIL_REGEX.test(cleanEmail)) {
      return res.status(400).json({ ok: false, error: 'Địa chỉ email chưa đúng định dạng.' });
    }
    if (cleanSubject.length < 3) {
      return res.status(400).json({ ok: false, error: 'Vui lòng nhập chủ đề liên hệ.' });
    }
    if (cleanMessage.length < 10) {
      return res.status(400).json({ ok: false, error: 'Nội dung tin nhắn cần ít nhất 10 ký tự.' });
    }

    const store = await readStore();
    const newEntry = {
      id: `msg-${Date.now()}`,
      name: cleanName,
      email: cleanEmail,
      subject: cleanSubject,
      message: cleanMessage,
      createdAt: new Date().toISOString(),
    };

    store.contacts.unshift(newEntry);
    await writeStore(store);

    return res.status(201).json({
      ok: true,
      message: 'Cảm ơn bạn đã liên hệ! Tin nhắn của bạn đã được ghi nhận.',
    });
  } catch (err) {
    next(err);
  }
});

export default router;
