/** @type {import('tailwindcss').Config} */
// ============================================================================
// BẢNG MÀU & PHÔNG CHỮ — sửa màu toàn website tại ĐÂY (một chỗ duy nhất)
// Cách dùng trong code:  bg-nen  text-chu  border-vien  bg-hong  text-ngoc ...
// ============================================================================
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        nen: '#000000', // Nền trang (đen thuần như TikTok)
        noi: '#121212', // Nền thẻ / khung nội dung
        noi2: '#1c1c1f', // Nền khi rê chuột / khung nổi cao hơn
        vien: '#2b2b2f', // Màu viền
        chu: '#ffffff', // Chữ chính
        mo: '#a1a1a6', // Chữ phụ / chú thích
        hong: '#fe2c55', // Màu nhấn chính của TikTok (nút chính, mục đang chọn)
        hongDam: '#e01b44', // Hồng đậm khi rê chuột vào nút
        ngoc: '#25f4ee', // Màu nhấn phụ (xanh ngọc) — chỉ dùng điểm xuyết
      },
      fontFamily: {
        sans: ['"Be Vietnam Pro"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
