import { Link } from 'react-router-dom';
import type { BrandProfile } from '../../kieu/kieuDuLieu';
import { MUC_MENU, CHAN_TRANG } from '../../cauhinh/noiDung';

export function ChanTrang({ thongTin }: { thongTin: BrandProfile }) {
  const nam = new Date().getFullYear();

  return (
    <footer className="border-t border-vien bg-nen">
      <div className="khung-trang grid gap-10 py-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-2xl font-bold text-chu">{thongTin.brandName}</p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-mo">{thongTin.shortBio}</p>
          <p className="mt-4 text-sm font-semibold text-ngoc">{thongTin.tiktokHandle}</p>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-sm font-semibold text-chu">{CHAN_TRANG.tieuDeCot1}</h3>
          <ul className="mt-4 space-y-3 text-sm text-mo">
            {MUC_MENU.filter((muc) => muc.duongDan !== '/').map((muc) => (
              <li key={muc.duongDan}>
                <Link to={muc.duongDan} className="transition-colors hover:text-chu">
                  {muc.nhan}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-4">
          <h3 className="text-sm font-semibold text-chu">{CHAN_TRANG.tieuDeCot2}</h3>
          <p className="mt-4 text-sm text-mo">
            Email: {thongTin.contactEmail || 'Đang cập nhật'}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {thongTin.socialLinks
              .filter((mang) => mang.url)
              .map((mang) => (
                <a
                  key={mang.platform}
                  href={mang.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nut-nho"
                >
                  {mang.platform}
                </a>
              ))}
          </div>
        </div>
      </div>

      <div className="border-t border-vien py-5 text-center text-xs text-mo">
        © {nam} {thongTin.brandName}. {CHAN_TRANG.banQuyen}
      </div>
    </footer>
  );
}
