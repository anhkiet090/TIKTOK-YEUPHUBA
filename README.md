# Yêu Phú Ba — TikTok My Profile (Full-Stack Creator Platform)

Website thương hiệu cá nhân & thư viện nội dung TikTok cho kênh **Yêu Phú Ba**, được xây dựng theo phong cách **giao diện tối kiểu TikTok**, tích hợp trợ lý **PHÚ BA AI** và trang quản trị nội dung.

## 0. Bản đồ file tiếng Việt (muốn sửa gì → mở file đó)

| Muốn sửa | Mở file |
|---|---|
| Màu sắc toàn web (đen, hồng, xanh ngọc...) | `tailwind.config.js` |
| Kiểu nút, thẻ, ô nhập dùng chung | `src/giaoDien.css` |
| Chữ menu, chân trang, lời chào & gợi ý chatbot | `src/cauhinh/noiDung.ts` |
| Thanh menu trên cùng | `src/thanhphan/giaodien/ThanhDauTrang.tsx` |
| Chân trang | `src/thanhphan/giaodien/ChanTrang.tsx` |
| Thẻ video / cửa sổ xem video | `src/thanhphan/video/TheVideo.tsx`, `CuaSoVideo.tsx` |
| Chatbot PHÚ BA AI | `src/thanhphan/chat/TroLyPhuBaAI.tsx` |
| Trang chủ | `src/trang/TrangChu.tsx` |
| Giới thiệu / Thư viện video / Thành tựu | `GioiThieu.tsx` / `ThuVienVideo.tsx` / `ThanhTuu.tsx` |
| Cộng đồng / Liên hệ / Quản trị | `CongDong.tsx` / `LienHe.tsx` / `QuanTri.tsx` |
| Bộ khung & bảng đường dẫn các trang | `src/UngDung.tsx` |
| Gọi API tới máy chủ | `src/dichvu/goiApi.ts` |
| Kiểu dữ liệu | `src/kieu/kieuDuLieu.ts` |

Tên video, tiểu sử, số liệu kênh: sửa ở trang `/admin`, không cần sửa code.

## 1. Cấu trúc thư mục
- `index.html`: File khởi đầu với cấu trúc chú thích tiếng Việt rõ ràng, chuẩn SEO (Open Graph, Structured Data JSON-LD).
- `.vscode/`: Cấu hình sẵn cho Visual Studio Code (tasks, extensions, formatter).
- `src/`: Mã nguồn Frontend (React, TypeScript, Tailwind CSS, React Router, Framer Motion).
- `server/`: Mã nguồn Backend (Node.js, Express, Rate Limiting, Sanitization, API PHÚ BA AI & Quản trị).

## 2. Cài đặt và mở nhanh bằng Visual Studio Code

Mở Terminal tại thư mục `tiktok-my-profile` và chạy:

```bash
# 1. Mở dự án trong Visual Studio Code
code .

# 2. Cài đặt thư viện Frontend và Backend
npm install
cd server && npm install && cd ..

# 3. Tạo file cấu hình môi trường .env từ mẫu
cp .env.example .env
```

Mở file `.env` và điền:
- `ADMIN_SECRET`: mật khẩu riêng để đăng nhập trang `/admin`.
- `GEMINI_API_KEY` hoặc `OPENAI_API_KEY`: để kích hoạt chatbot **PHÚ BA AI** thực tế.

## 3. Chạy dự án
```bash
npm run dev
```
- Giao diện web: `http://localhost:5173`
- Máy chủ API: `http://localhost:4000`
- Trang quản trị nội dung: `http://localhost:5173/admin`

## 4. Triển khai Production
```bash
npm run build
```
Thư mục `dist/` sẽ chứa bản build tối ưu của Frontend để triển khai lên Vercel, Netlify hoặc phục vụ trực tiếp qua Nginx/Node.js cùng `server/index.js`.
