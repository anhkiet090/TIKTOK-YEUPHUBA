import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';

import publicRoutes from './routes/public.js';
import contactRoutes from './routes/contact.js';
import chatRoutes from './routes/chat.js';
import adminRoutes from './routes/admin.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// Nạp biến môi trường từ thư mục gốc hoặc thư mục server
dotenv.config({ path: path.resolve(__dirname, '../.env') });
dotenv.config({ path: path.resolve(__dirname, '.env') });

const app = express();
const PORT = Number(process.env.PORT) || 4000;

// Khi chạy sau proxy của host (Render, Railway...) cần tin proxy để lấy đúng IP người dùng
app.set('trust proxy', 1);

// Bảo mật + cho phép phông Google, ảnh ngoài và video nhúng TikTok
app.use(
  helmet({
    crossOriginResourcePolicy: false,
    contentSecurityPolicy: {
      useDefaults: true,
      directives: {
        'style-src': ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        'font-src': ["'self'", 'https://fonts.gstatic.com', 'data:'],
        'img-src': ["'self'", 'data:', 'https:'],
        'frame-src': ["'self'", 'https://www.tiktok.com'],
        'upgrade-insecure-requests': null,
      },
    },
  })
);
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  })
);
app.use(express.json({ limit: '1mb' }));

// Kiểm tra trạng thái máy chủ
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'Yêu Phú Ba API', timestamp: new Date().toISOString() });
});

app.use('/api', publicRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/admin', adminRoutes);

// Phục vụ giao diện đã build (thư mục dist) từ cùng một máy chủ — dùng khi đưa web lên mạng
const thuMucDist = path.resolve(__dirname, '../dist');
if (fs.existsSync(thuMucDist)) {
  app.use(express.static(thuMucDist));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(thuMucDist, 'index.html'));
  });
}

// Xử lý lỗi tập trung
app.use((err, _req, res, _next) => {
  console.error('Lỗi máy chủ:', err);
  res.status(500).json({
    ok: false,
    error: 'Đã có lỗi xảy ra trên máy chủ. Vui lòng thử lại sau.',
  });
});

app.listen(PORT, () => {
  console.log(`[Yêu Phú Ba API] Đang chạy tại http://localhost:${PORT}`);
});
