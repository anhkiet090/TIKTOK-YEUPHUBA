import type { ReactNode } from 'react';

/** Tiêu đề đầu mỗi mục: tên mục + mô tả ngắn bên trái, hành động (nếu có) bên phải */
export function TieuDeMuc({
  tieuDe,
  moTa,
  hanhDong,
  tieuDeLon = false,
}: {
  tieuDe: string;
  moTa?: string;
  hanhDong?: ReactNode;
  /** true = dùng cho tiêu đề chính của trang (h1) */
  tieuDeLon?: boolean;
}) {
  const The = tieuDeLon ? 'h1' : 'h2';
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-2xl">
        <The
          className={`font-bold tracking-tight text-chu ${
            tieuDeLon ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl'
          }`}
        >
          {tieuDe}
        </The>
        {moTa && <p className="mt-2 text-sm leading-relaxed text-mo sm:text-base">{moTa}</p>}
      </div>
      {hanhDong}
    </div>
  );
}
