import { useState } from 'react';
import { Lock, Plus, Trash2 } from 'lucide-react';
import {
  adminFetchOverview,
  adminAddVideo,
  adminDeleteVideo,
  adminUpdateProfile,
} from '../dichvu/goiApi';
import type { VideoItem } from '../kieu/kieuDuLieu';
import { TieuDeMuc } from '../thanhphan/chung/TieuDeMuc';

export function QuanTri({ onLamMoiTrang }: { onLamMoiTrang: () => void }) {
  const [maBaoMat, setMaBaoMat] = useState('');
  const [daDangNhap, setDaDangNhap] = useState(false);
  const [duLieu, setDuLieu] = useState<any>(null);
  const [loi, setLoi] = useState('');
  const [dangTai, setDangTai] = useState(false);

  // Biểu mẫu thêm video
  const [tieuDe, setTieuDe] = useState('');
  const [linkTikTok, setLinkTikTok] = useState('');
  const [linkAnhBia, setLinkAnhBia] = useState('');
  const [danhMuc, setDanhMuc] = useState('Khám phá & Trải nghiệm');
  const [moTa, setMoTa] = useState('');
  const [noiBat, setNoiBat] = useState(true);

  async function xuLyDangNhap(e: React.FormEvent) {
    e.preventDefault();
    setDangTai(true);
    setLoi('');
    try {
      const tongQuan = await adminFetchOverview(maBaoMat);
      setDuLieu(tongQuan);
      setDaDangNhap(true);
    } catch (err) {
      setLoi(err instanceof Error ? err.message : 'Xác thực thất bại.');
    } finally {
      setDangTai(false);
    }
  }

  async function xuLyThemVideo(e: React.FormEvent) {
    e.preventDefault();
    try {
      const videoMoi = await adminAddVideo(maBaoMat, {
        title: tieuDe,
        tiktokUrl: linkTikTok,
        thumbnailUrl: linkAnhBia,
        category: danhMuc,
        description: moTa,
        featured: noiBat,
      });
      setDuLieu((truoc: any) => ({
        ...truoc,
        videos: [videoMoi, ...(truoc?.videos || [])],
      }));
      setTieuDe('');
      setLinkTikTok('');
      setLinkAnhBia('');
      setMoTa('');
      onLamMoiTrang();
    } catch (err) {
      setLoi(err instanceof Error ? err.message : 'Không thể thêm video.');
    }
  }

  async function xuLyXoaVideo(id: string) {
    try {
      await adminDeleteVideo(maBaoMat, id);
      setDuLieu((truoc: any) => ({
        ...truoc,
        videos: truoc.videos.filter((v: VideoItem) => v.id !== id),
      }));
      onLamMoiTrang();
    } catch (err) {
      setLoi(err instanceof Error ? err.message : 'Không thể xóa video.');
    }
  }

  async function xuLyLuuThongTin(e: React.FormEvent) {
    e.preventDefault();
    try {
      const daCapNhat = await adminUpdateProfile(maBaoMat, duLieu.profile);
      setDuLieu((truoc: any) => ({ ...truoc, profile: daCapNhat }));
      onLamMoiTrang();
    } catch (err) {
      setLoi(err instanceof Error ? err.message : 'Không thể lưu thông tin.');
    }
  }

  function capNhatThongTin(truong: string, giaTri: string) {
    setDuLieu((truoc: any) => ({
      ...truoc,
      profile: { ...truoc.profile, [truong]: giaTri },
    }));
  }

  /* ===== MÀN HÌNH ĐĂNG NHẬP ===== */
  if (!daDangNhap) {
    return (
      <div className="mx-auto max-w-md px-5 py-20">
        <div className="the p-8">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-hong/15 text-hong">
            <Lock className="h-5 w-5" />
          </span>
          <h1 className="mt-5 text-2xl font-bold text-chu">Đăng nhập quản trị</h1>
          <p className="mt-2 text-sm leading-relaxed text-mo">
            Nhập mã bảo mật ADMIN_SECRET đã cấu hình trong file .env trên máy chủ để quản lý video, thông tin kênh và hộp thư liên hệ.
          </p>
          <form onSubmit={xuLyDangNhap} className="mt-6 space-y-4">
            <input
              type="password"
              required
              value={maBaoMat}
              onChange={(e) => setMaBaoMat(e.target.value)}
              placeholder="Nhập mã ADMIN_SECRET"
              aria-label="Mã bảo mật quản trị"
              className="o-nhap"
            />
            {loi && <p className="text-sm text-hong">{loi}</p>}
            <button type="submit" disabled={dangTai} className="nut-hong w-full">
              {dangTai ? 'Đang kiểm tra...' : 'Đăng nhập'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  /* ===== BẢNG QUẢN TRỊ ===== */
  return (
    <div className="khung-trang space-y-8 py-14">
      <div>
        <TieuDeMuc
          tieuDeLon
          tieuDe="Quản lý nội dung website"
          moTa="Cập nhật video TikTok, thông tin thương hiệu và xem tin nhắn từ khán giả mà không cần sửa code."
        />
        {loi && <p className="mt-3 text-sm text-hong">{loi}</p>}
      </div>

      {/* Thêm video mới */}
      <section className="the p-6">
        <h2 className="text-lg font-bold text-chu">Thêm video TikTok mới</h2>
        <form onSubmit={xuLyThemVideo} className="mt-5 grid gap-4 sm:grid-cols-2">
          <input
            type="text"
            required
            value={tieuDe}
            onChange={(e) => setTieuDe(e.target.value)}
            placeholder="Tên video *"
            aria-label="Tên video"
            className="o-nhap"
          />
          <input
            type="url"
            required
            value={linkTikTok}
            onChange={(e) => setLinkTikTok(e.target.value)}
            placeholder="Link video TikTok gốc *"
            aria-label="Link video TikTok"
            className="o-nhap"
          />
          <input
            type="url"
            value={linkAnhBia}
            onChange={(e) => setLinkAnhBia(e.target.value)}
            placeholder="Link ảnh bìa 9:16 (tùy chọn)"
            aria-label="Link ảnh bìa"
            className="o-nhap"
          />
          <select
            value={danhMuc}
            onChange={(e) => setDanhMuc(e.target.value)}
            aria-label="Chuyên mục"
            className="o-nhap"
          >
            {(duLieu?.categories || []).map((c: string) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <textarea
            value={moTa}
            onChange={(e) => setMoTa(e.target.value)}
            placeholder="Mô tả ngắn về video"
            aria-label="Mô tả video"
            className="o-nhap sm:col-span-2"
            rows={2}
          />
          <label className="flex items-center gap-2.5 text-sm text-chu">
            <input
              type="checkbox"
              checked={noiBat}
              onChange={(e) => setNoiBat(e.target.checked)}
              className="h-4 w-4 accent-hong"
            />
            Đánh dấu là video nổi bật trên trang chủ
          </label>
          <div className="sm:text-right">
            <button type="submit" className="nut-hong">
              <Plus className="h-4 w-4" />
              Thêm video
            </button>
          </div>
        </form>
      </section>

      {/* Danh sách video hiện tại */}
      <section className="the p-6">
        <h2 className="text-lg font-bold text-chu">
          Danh sách video ({duLieu?.videos?.length || 0})
        </h2>
        <div className="mt-4 divide-y divide-vien">
          {(duLieu?.videos || []).map((v: VideoItem) => (
            <div key={v.id} className="flex items-center justify-between gap-4 py-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-chu">{v.title}</p>
                <p className="text-xs text-mo">
                  {v.category} • {v.publishedAt}
                </p>
              </div>
              <button
                type="button"
                onClick={() => xuLyXoaVideo(v.id)}
                className="nut-nho shrink-0 !text-hong hover:!border-hong"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Xóa
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Cập nhật nhanh thông tin thương hiệu */}
      <section className="the p-6">
        <h2 className="text-lg font-bold text-chu">Thông tin thương hiệu & liên hệ</h2>
        <form onSubmit={xuLyLuuThongTin} className="mt-5 grid gap-4 sm:grid-cols-2">
          <input
            type="text"
            value={duLieu?.profile?.tagline || ''}
            onChange={(e) => capNhatThongTin('tagline', e.target.value)}
            placeholder="Khẩu hiệu (tagline)"
            aria-label="Khẩu hiệu"
            className="o-nhap"
          />
          <input
            type="email"
            value={duLieu?.profile?.contactEmail || ''}
            onChange={(e) => capNhatThongTin('contactEmail', e.target.value)}
            placeholder="Email liên hệ"
            aria-label="Email liên hệ"
            className="o-nhap"
          />
          <div className="sm:col-span-2">
            <button type="submit" className="nut-hong">
              Lưu thay đổi
            </button>
          </div>
        </form>
      </section>

      {/* Hộp thư liên hệ */}
      <section className="the p-6">
        <h2 className="text-lg font-bold text-chu">
          Tin nhắn liên hệ ({duLieu?.contacts?.length || 0})
        </h2>
        <div className="mt-4 space-y-3">
          {(duLieu?.contacts || []).length === 0 ? (
            <p className="text-sm text-mo">Chưa có tin nhắn nào.</p>
          ) : (
            duLieu.contacts.map((c: any) => (
              <div key={c.id} className="rounded-xl border border-vien bg-noi2 p-4 text-sm">
                <p className="font-semibold text-chu">
                  {c.subject} — <span className="font-normal text-mo">{c.name} ({c.email})</span>
                </p>
                <p className="mt-1 text-mo">{c.message}</p>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
