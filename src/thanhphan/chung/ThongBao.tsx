import { CheckCircle2, AlertCircle, X } from 'lucide-react';

export interface TrangThaiThongBao {
  id: number;
  type: 'success' | 'error';
  message: string;
}

export function ThongBao({
  thongBao,
  onDong,
}: {
  thongBao: TrangThaiThongBao | null;
  onDong: () => void;
}) {
  if (!thongBao) return null;

  const thanhCong = thongBao.type === 'success';
  return (
    <div
      role="status"
      className="fixed bottom-24 right-6 z-50 flex max-w-sm items-start gap-3 rounded-xl border border-vien bg-noi2 px-4 py-3 shadow-2xl"
    >
      {thanhCong ? (
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-ngoc" />
      ) : (
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-hong" />
      )}
      <p className="text-sm leading-relaxed text-chu">{thongBao.message}</p>
      <button
        type="button"
        onClick={onDong}
        aria-label="Đóng thông báo"
        className="ml-2 text-mo transition-colors hover:text-chu"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
