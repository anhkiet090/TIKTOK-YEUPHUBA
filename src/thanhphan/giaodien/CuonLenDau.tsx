import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';

/** Tự cuộn lên đầu khi đổi trang + nút cuộn nhanh lên đầu trang */
export function CuonLenDau() {
  const { pathname } = useLocation();
  const [hienNut, setHienNut] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);

  useEffect(() => {
    const khiCuon = () => setHienNut(window.scrollY > 360);
    window.addEventListener('scroll', khiCuon, { passive: true });
    return () => window.removeEventListener('scroll', khiCuon);
  }, []);

  if (!hienNut) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Cuộn lên đầu trang"
      className="fixed bottom-6 left-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-vien bg-noi/90 text-chu backdrop-blur transition-colors hover:border-chu hover:bg-noi2"
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
