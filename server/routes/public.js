import { Router } from 'express';
import { readStore } from '../data/db.js';

const router = Router();

// Lấy thông tin tổng quan website (thương hiệu, danh mục, thành tựu, video nổi bật)
router.get('/site-data', async (_req, res, next) => {
  try {
    const store = await readStore();
    res.json({
      ok: true,
      data: {
        profile: store.profile,
        categories: store.categories,
        achievements: store.achievements,
        featuredVideos: store.videos.filter((v) => v.featured),
        totalVideos: store.videos.length,
        aiConfigured: Boolean(process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY),
      },
    });
  } catch (err) {
    next(err);
  }
});

// Tìm kiếm, lọc theo danh mục và phân trang Thư viện Video
router.get('/videos', async (req, res, next) => {
  try {
    const store = await readStore();
    const search = String(req.query.q || '').trim().toLowerCase();
    const category = String(req.query.category || '').trim();
    const page = Math.max(1, Number.parseInt(String(req.query.page || '1'), 10) || 1);
    const limit = Math.min(24, Math.max(1, Number.parseInt(String(req.query.limit || '8'), 10) || 8));

    let items = [...store.videos];

    if (category && category !== 'Tất cả') {
      items = items.filter((v) => v.category === category);
    }

    if (search) {
      items = items.filter(
        (v) =>
          v.title.toLowerCase().includes(search) ||
          v.description.toLowerCase().includes(search) ||
          v.category.toLowerCase().includes(search)
      );
    }

    // Sắp xếp video nổi bật lên trước, sau đó theo ngày đăng mới nhất
    items.sort((a, b) => {
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return String(b.publishedAt).localeCompare(String(a.publishedAt));
    });

    const total = items.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const offset = (page - 1) * limit;
    const paginated = items.slice(offset, offset + limit);

    res.json({
      ok: true,
      data: {
        items: paginated,
        pagination: {
          page,
          limit,
          total,
          totalPages,
          hasMore: page < totalPages,
        },
      },
    });
  } catch (err) {
    next(err);
  }
});

export default router;
