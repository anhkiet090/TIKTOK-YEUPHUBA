import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Settings } from 'lucide-react';
import { MUC_MENU, LINK_TIKTOK_MAC_DINH, CHU_NUT_THEO_DOI } from '../../cauhinh/noiDung';

/** Biểu tượng thương hiệu: ô vuông bo góc, chữ lệch màu xanh ngọc – hồng */
function BieuTuongThuongHieu({ ten }: { ten: string }) {
  const chuViet = ten
    .split(' ')
    .map((tu) => tu[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  return (
    <span
      aria-hidden="true"
      className="chu-lech-mau flex h-9 w-9 items-center justify-center rounded-lg bg-noi2 text-sm font-extrabold text-chu"
    >
      {chuViet}
    </span>
  );
}

export function ThanhDauTrang({
  tenThuongHieu,
  linkTikTok,
}: {
  tenThuongHieu: string;
  linkTikTok: string;
}) {
  const [moMenu, setMoMenu] = useState(false);
  const linkTheoDoi = linkTikTok || LINK_TIKTOK_MAC_DINH;

  return (
    <header className="sticky top-0 z-40 border-b border-vien bg-nen/90 backdrop-blur-md">
      <div className="khung-trang flex h-16 items-center justify-between gap-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3" aria-label={`${tenThuongHieu} — về trang chủ`}>
          <BieuTuongThuongHieu ten={tenThuongHieu} />
          <span className="text-lg font-bold tracking-tight text-chu">{tenThuongHieu}</span>
        </Link>

        {/* Menu máy tính */}
        <nav aria-label="Điều hướng chính" className="hidden h-full items-stretch gap-1 lg:flex">
          {MUC_MENU.map((muc) => (
            <NavLink
              key={muc.duongDan}
              to={muc.duongDan}
              end={muc.duongDan === '/'}
              className={({ isActive }) =>
                `relative flex items-center px-4 text-sm font-medium transition-colors ${
                  isActive ? 'text-chu' : 'text-mo hover:text-chu'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {muc.nhan}
                  {isActive && (
                    <span className="absolute inset-x-4 bottom-0 h-0.5 rounded-full bg-hong" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 text-sm text-mo transition-colors hover:text-chu"
          >
            <Settings className="h-4 w-4" />
            Quản trị
          </Link>
          <a
            href={linkTheoDoi}
            target="_blank"
            rel="noopener noreferrer"
            className="nut-hong !px-5 !py-2"
          >
            {CHU_NUT_THEO_DOI}
          </a>
        </div>

        {/* Nút mở menu điện thoại */}
        <button
          type="button"
          onClick={() => setMoMenu((truoc) => !truoc)}
          aria-label={moMenu ? 'Đóng menu' : 'Mở menu'}
          aria-expanded={moMenu}
          className="rounded-lg p-2 text-chu transition-colors hover:bg-noi2 lg:hidden"
        >
          {moMenu ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Menu điện thoại */}
      {moMenu && (
        <div className="border-t border-vien bg-nen lg:hidden">
          <nav className="khung-trang flex flex-col py-3">
            {MUC_MENU.map((muc) => (
              <NavLink
                key={muc.duongDan}
                to={muc.duongDan}
                end={muc.duongDan === '/'}
                onClick={() => setMoMenu(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-3 text-base font-medium ${
                    isActive ? 'bg-noi text-hong' : 'text-chu hover:bg-noi'
                  }`
                }
              >
                {muc.nhan}
              </NavLink>
            ))}
            <Link
              to="/admin"
              onClick={() => setMoMenu(false)}
              className="rounded-lg px-3 py-3 text-sm text-mo hover:bg-noi"
            >
              Quản trị nội dung
            </Link>
            <a
              href={linkTheoDoi}
              target="_blank"
              rel="noopener noreferrer"
              className="nut-hong mt-3"
            >
              {CHU_NUT_THEO_DOI} trên TikTok
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
