import { Router } from 'express';
import { readStore, sanitizeText } from '../data/db.js';
import { createRateLimiter } from '../middleware/rateLimit.js';

const router = Router();

const chatLimiter = createRateLimiter({
  windowMs: 60_000,
  maxRequests: 15,
  message: 'PHÚ BA AI đang nhận nhiều câu hỏi. Bạn vui lòng đợi một lát rồi hỏi tiếp nhé.',
});

function buildSystemPrompt(store) {
  const { profile, videos, achievements, knowledgeBase } = store;

  const videoSummary = videos
    .slice(0, 20)
    .map((v) => `- "${v.title}" (${v.category}) | Ngày: ${v.publishedAt} | Link: ${v.tiktokUrl}`)
    .join('\n');

  const kbSummary = knowledgeBase
    .map((k) => `- ${k.topic}: ${k.content}`)
    .join('\n');

  const achSummary = achievements
    .map((a) => `- [${a.year}] ${a.title}: ${a.description}`)
    .join('\n');

  return `Bạn là PHÚ BA AI, trợ lý AI chính thức trên website thương hiệu cá nhân của kênh TikTok "${profile.brandName}" (${profile.tiktokHandle}).
Phong cách giao tiếp: Tự nhiên, lịch sự, gần gũi bằng tiếng Việt, ngắn gọn và chính xác.
Nguyên tắc:
- Chỉ trả lời dựa trên dữ liệu thực tế được cung cấp dưới đây. Không tự bịa số liệu lượt xem, người theo dõi hoặc video không có trong danh sách.
- Nếu người dùng hỏi tìm video, hãy gợi ý video phù hợp từ danh sách kèm đường dẫn nếu có.
- Nếu người dùng muốn liên hệ hợp tác, hướng dẫn họ vào trang Liên hệ hoặc dùng email ${profile.contactEmail || 'trên trang Liên hệ'}.

THÔNG TIN KÊNH:
- Thương hiệu: ${profile.brandName} (${profile.tiktokHandle})
- Giới thiệu: ${profile.shortBio}
- Câu chuyện: ${profile.story}
- Định hướng sáng tạo: ${profile.creativeDirection}

KIẾN THỨC BỔ SUNG:
${kbSummary || 'Chưa có thêm dữ liệu.'}

THÀNH TỰU:
${achSummary || 'Đang cập nhật.'}

DANH SÁCH VIDEO HIỆN CÓ:
${videoSummary || 'Chưa có video nào được thêm.'}`;
}

router.post('/', chatLimiter, async (req, res, next) => {
  try {
    const geminiKey = process.env.GEMINI_API_KEY;
    const openaiKey = process.env.OPENAI_API_KEY;

    // Không giả lập AI nếu chưa kết nối dịch vụ AI thực tế
    if (!geminiKey && !openaiKey) {
      return res.status(503).json({
        ok: false,
        code: 'AI_NOT_CONFIGURED',
        error:
          'PHÚ BA AI chưa được kết nối dịch vụ AI thực tế. Chủ website vui lòng thêm GEMINI_API_KEY hoặc OPENAI_API_KEY vào file .env ở máy chủ để kích hoạt.',
      });
    }

    const { message, history = [] } = req.body || {};
    const cleanMessage = sanitizeText(message, 1000);
    if (!cleanMessage) {
      return res.status(400).json({ ok: false, error: 'Vui lòng nhập nội dung câu hỏi.' });
    }

    const store = await readStore();
    const systemPrompt = buildSystemPrompt(store);

    const safeHistory = Array.isArray(history)
      ? history
          .slice(-8)
          .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
      : [];

    if (geminiKey) {
      const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
      const contents = [
        ...safeHistory.map((m) => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: sanitizeText(m.content, 1000) }],
        })),
        { role: 'user', parts: [{ text: cleanMessage }] },
      ];

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(geminiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents,
            generationConfig: { temperature: 0.6, maxOutputTokens: 700 },
          }),
        }
      );

      if (!response.ok) {
        const errBody = await response.text();
        console.error('Gemini API error:', errBody);
        return res.status(502).json({
          ok: false,
          error: 'Không thể kết nối tới dịch vụ Gemini AI lúc này. Vui lòng thử lại sau.',
        });
      }

      const data = await response.json();
      const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
      if (!reply) {
        return res.status(502).json({ ok: false, error: 'AI không trả về nội dung hợp lệ.' });
      }
      return res.json({ ok: true, reply });
    }

    // Fallback sang OpenAI nếu chỉ cấu hình OPENAI_API_KEY
    const openaiModel = process.env.OPENAI_MODEL || 'gpt-4o-mini';
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${openaiKey}`,
      },
      body: JSON.stringify({
        model: openaiModel,
        temperature: 0.6,
        max_tokens: 700,
        messages: [
          { role: 'system', content: systemPrompt },
          ...safeHistory.map((m) => ({ role: m.role, content: sanitizeText(m.content, 1000) })),
          { role: 'user', content: cleanMessage },
        ],
      }),
    });

    if (!response.ok) {
      const errBody = await response.text();
      console.error('OpenAI API error:', errBody);
      return res.status(502).json({
        ok: false,
        error: 'Không thể kết nối tới dịch vụ OpenAI lúc này. Vui lòng thử lại sau.',
      });
    }

    const data = await response.json();
    const reply = data?.choices?.[0]?.message?.content?.trim();
    if (!reply) {
      return res.status(502).json({ ok: false, error: 'AI không trả về nội dung hợp lệ.' });
    }
    return res.json({ ok: true, reply });
  } catch (err) {
    next(err);
  }
});

export default router;
