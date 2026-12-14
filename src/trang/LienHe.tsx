import { useState } from 'react';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { sendContactForm } from '../dichvu/goiApi';
import type { SiteData } from '../kieu/kieuDuLieu';
import { TieuDeMuc } from '../thanhphan/chung/TieuDeMuc';

export function LienHe({ duLieuWeb }: { duLieuWeb: SiteData }) {
  const { profile } = duLieuWeb;
  const [hoTen, setHoTen] = useState('');
  const [email, setEmail] = useState('');
  const [chuDe, setChuDe] = useState('');
  const [noiDung, setNoiDung] = useState('');
  const [oChongSpam, setOChongSpam] = useState(''); // Ô ẩn chống bot spam
  const [dangGui, setDangGui] = useState(false);
  const [ketQua, setKetQua] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  async function xuLyGui(e: React.FormEvent) {
    e.preventDefault();
    setKetQua(null);
    setDangGui(true);

    try {
      const phanHoi = await sendContactForm({
        name: hoTen,
        email,
        subject: chuDe,
        message: noiDung,
        website: oChongSpam,
      });
      setKetQua({ type: 'success', text: phanHoi.message });
      setHoTen('');
      setEmail('');
      setChuDe('');
      setNoiDung('');
    } catch (err) {
      setKetQua({
        type: 'error',
        text: err instanceof Error ? err.message : 'Gửi tin nhắn thất bại. Vui lòng thử lại.',
      });
    } finally {
      setDangGui(false);
    }
  }

  return (
    <div className="khung-trang py-14 lg:py-20">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <TieuDeMuc tieuDeLon tieuDe={`Liên hệ ${profile.brandName}`} />
          <p className="mt-4 text-base leading-relaxed text-mo">
            Dành cho lời mời hợp tác thương hiệu, góp ý nội dung hoặc kết nối truyền thông. Tin nhắn của bạn sẽ được lưu trực tiếp vào hệ thống quản trị.
          </p>
          <div className="the mt-8 p-5">
            <p className="text-sm text-mo">Email trực tiếp</p>
            <p className="mt-1 text-base font-semibold text-chu">
              {profile.contactEmail || 'Đang cập nhật'}
            </p>
          </div>
        </div>

        <form onSubmit={xuLyGui} className="the space-y-5 p-6 sm:p-8 lg:col-span-7">
          {/* Trường ẩn chống bot spam — không xóa */}
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={oChongSpam}
            onChange={(e) => setOChongSpam(e.target.value)}
            className="hidden"
            aria-hidden="true"
          />

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="lienhe-hoten" className="nhan-o-nhap">
                Họ và tên *
              </label>
              <input
                id="lienhe-hoten"
                type="text"
                required
                value={hoTen}
                onChange={(e) => setHoTen(e.target.value)}
                placeholder="Nguyễn Văn A"
                className="o-nhap"
              />
            </div>
            <div>
              <label htmlFor="lienhe-email" className="nhan-o-nhap">
                Email *
              </label>
              <input
                id="lienhe-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ten@example.com"
                className="o-nhap"
              />
            </div>
          </div>

          <div>
            <label htmlFor="lienhe-chude" className="nhan-o-nhap">
              Chủ đề *
            </label>
            <input
              id="lienhe-chude"
              type="text"
              required
              value={chuDe}
              onChange={(e) => setChuDe(e.target.value)}
              placeholder="Hợp tác nội dung / Góp ý kênh"
              className="o-nhap"
            />
          </div>

          <div>
            <label htmlFor="lienhe-noidung" className="nhan-o-nhap">
              Nội dung *
            </label>
            <textarea
              id="lienhe-noidung"
              required
              rows={5}
              value={noiDung}
              onChange={(e) => setNoiDung(e.target.value)}
              placeholder="Chia sẻ chi tiết nội dung bạn muốn trao đổi..."
              className="o-nhap"
            />
          </div>

          {ketQua && (
            <div
              role="status"
              className={`flex items-start gap-2.5 rounded-xl border p-4 text-sm ${
                ketQua.type === 'success'
                  ? 'border-ngoc/40 bg-ngoc/10 text-chu'
                  : 'border-hong/40 bg-hong/10 text-chu'
              }`}
            >
              {ketQua.type === 'success' ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-ngoc" />
              ) : (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-hong" />
              )}
              <span>{ketQua.text}</span>
            </div>
          )}

          <button type="submit" disabled={dangGui} className="nut-hong">
            <Send className="h-4 w-4" />
            {dangGui ? 'Đang gửi...' : 'Gửi tin nhắn'}
          </button>
        </form>
      </div>
    </div>
  );
}
