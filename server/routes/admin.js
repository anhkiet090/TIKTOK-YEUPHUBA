import { Router } from 'express';
import { readStore, writeStore, sanitizeText, extractTikTokVideoId } from '../data/db.js';
import { requireAdmin } from '../middleware/auth.js';

const router = Router();

router.use(requireAdmin);

// Lấy toàn bộ dữ liệu quản trị (bao gồm hộp thư liên hệ & kiến thức AI)
router.get('/overview', async (_req, res, next) => {
  try {
    const store = await readStore();
    res.json({ ok: true, data: store });
  } catch (err) {
    next(err);
  }
});

// Cập nhật thông tin thương hiệu & thống kê
router.put('/profile', async (req, res, next) => {
  try {
    const store = await readStore();
    const body = req.body || {};
    store.profile = {
      ...store.profile,
      brandName: sanitizeText(body.brandName ?? store.profile.brandName, 100),
      tiktokHandle: sanitizeText(body.tiktokHandle ?? store.profile.tiktokHandle, 80),
      tiktokUrl: sanitizeText(body.tiktokUrl ?? store.profile.tiktokUrl, 300),
      tagline: sanitizeText(body.tagline ?? store.profile.tagline, 200),
      shortBio: sanitizeText(body.shortBio ?? store.profile.shortBio, 600),
      story: sanitizeText(body.story ?? store.profile.story, 2000),
      creativeDirection: sanitizeText(body.creativeDirection ?? store.profile.creativeDirection, 1000),
      personality: sanitizeText(body.personality ?? store.profile.personality, 500),
      contactEmail: sanitizeText(body.contactEmail ?? store.profile.contactEmail, 160),
      stats: Array.isArray(body.stats) ? body.stats : store.profile.stats,
      socialLinks: Array.isArray(body.socialLinks) ? body.socialLinks : store.profile.socialLinks,
    };
    await writeStore(store);
    res.json({ ok: true, data: store.profile });
  } catch (err) {
    next(err);
  }
});

// Thêm video mới vào thư viện
router.post('/videos', async (req, res, next) => {
  try {
    const body = req.body || {};
    const title = sanitizeText(body.title, 200);
    const tiktokUrl = sanitizeText(body.tiktokUrl, 500);
    if (!title || !tiktokUrl) {
      return res.status(400).json({ ok: false, error: 'Cần nhập tên video và đường dẫn TikTok.' });
    }

    const store = await readStore();
    const newVideo = {
      id: `vid-${Date.now()}`,
      title,
      description: sanitizeText(body.description, 1000),
      category: sanitizeText(body.category, 80) || store.categories[0] || 'Khác',
      tiktokUrl,
      tiktokVideoId: extractTikTokVideoId(tiktokUrl),
      thumbnailUrl: sanitizeText(body.thumbnailUrl, 500),
      publishedAt: sanitizeText(body.publishedAt, 20) || new Date().toISOString().slice(0, 10),
      views: body.views ? Number(body.views) : null,
      featured: Boolean(body.featured),
      isPlaceholder: false,
    };

    store.videos.unshift(newVideo);
    await writeStore(store);
    res.status(201).json({ ok: true, data: newVideo });
  } catch (err) {
    next(err);
  }
});

// Xóa video
router.delete('/videos/:id', async (req, res, next) => {
  try {
    const store = await readStore();
    const before = store.videos.length;
    store.videos = store.videos.filter((v) => v.id !== req.params.id);
    if (store.videos.length === before) {
      return res.status(404).json({ ok: false, error: 'Không tìm thấy video.' });
    }
    await writeStore(store);
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

// Cập nhật kiến thức cho PHÚ BA AI
router.post('/knowledge', async (req, res, next) => {
  try {
    const topic = sanitizeText(req.body?.topic, 120);
    const content = sanitizeText(req.body?.content, 1500);
    if (!topic || !content) {
      return res.status(400).json({ ok: false, error: 'Cần nhập chủ đề và nội dung kiến thức.' });
    }
    const store = await readStore();
    const item = { id: `kb-${Date.now()}`, topic, content };
    store.knowledgeBase.push(item);
    await writeStore(store);
    res.status(201).json({ ok: true, data: item });
  } catch (err) {
    next(err);
  }
});

export default router;
