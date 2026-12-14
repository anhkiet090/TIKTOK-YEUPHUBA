import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STORE_PATH = path.join(__dirname, 'store.json');

export async function readStore() {
  const raw = await fs.readFile(STORE_PATH, 'utf8');
  return JSON.parse(raw);
}

export async function writeStore(data) {
  await fs.writeFile(STORE_PATH, JSON.stringify(data, null, 2), 'utf8');
  return data;
}

// Làm sạch chuỗi cơ bản chống XSS khi lưu và trả về dữ liệu văn bản
export function sanitizeText(value, maxLength = 2000) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLength);
}

// Tách ID video TikTok từ URL (hỗ trợ dạng https://www.tiktok.com/@user/video/1234567890)
export function extractTikTokVideoId(url) {
  if (typeof url !== 'string') return '';
  const match = url.match(/\/video\/(\d+)/);
  return match ? match[1] : '';
}
