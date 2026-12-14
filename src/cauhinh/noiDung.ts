// ============================================================================
// NỘI DUNG CỐ ĐỊNH CỦA WEBSITE — chữ trên menu, chân trang, chatbot...
// Muốn đổi chữ nào → sửa tại đây, không cần mò trong từng trang.
// (Thông tin kênh như tên, tiểu sử, video… sửa ở trang /admin, không phải ở đây.)
// ============================================================================

/** Các mục trên thanh menu (đường dẫn phải khớp với bảng route trong UngDung.tsx) */
export const MUC_MENU = [
  { duongDan: '/', nhan: 'Trang chủ' },
  { duongDan: '/gioi-thieu', nhan: 'Giới thiệu' },
  { duongDan: '/thu-vien-video', nhan: 'Thư viện video' },
  { duongDan: '/thanh-tuu', nhan: 'Thành tựu' },
  { duongDan: '/cong-dong', nhan: 'Cộng đồng' },
  { duongDan: '/lien-he', nhan: 'Liên hệ' },
];

/** Liên kết TikTok dự phòng khi chưa cấu hình trong trang quản trị */
export const LINK_TIKTOK_MAC_DINH = 'https://www.tiktok.com/@yeuphuba1';

/** Chữ trên nút theo dõi */
export const CHU_NUT_THEO_DOI = 'Theo dõi';

/** Chân trang */
export const CHAN_TRANG = {
  tieuDeCot1: 'Khám phá',
  tieuDeCot2: 'Kết nối & hợp tác',
  banQuyen: 'Nền tảng thương hiệu cá nhân & thư viện nội dung TikTok.',
};

/** Trợ lý PHÚ BA AI */
export const TRO_LY_AI = {
  ten: 'PHÚ BA AI',
  loiChao:
    'Xin chào! Mình là PHÚ BA AI — trợ lý riêng của kênh TikTok Yêu Phú Ba. Bạn muốn tìm hiểu về kênh, gợi ý video hay liên hệ hợp tác?',
  goiYNhanh: ['Giới thiệu về Yêu Phú Ba', 'Gợi ý video nổi bật', 'Cách liên hệ hợp tác'],
  khoaLuuTru: 'phuba_ai_history_v1',
};
