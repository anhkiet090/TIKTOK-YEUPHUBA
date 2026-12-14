import { useEffect } from 'react';
import { X, ExternalLink, Share2 } from 'lucide-react';
import type { VideoItem } from '../../kieu/kieuDuLieu';

/** Cửa sổ xem video: bên trái là trình phát 9:16, bên phải là thông tin */
export function CuaSoVideo({
  video,
  onDong,
  onChiaSe,
}: {
  video: VideoItem | null;
  onDong: () => void;
  onChiaSe: (video: VideoItem) => void;
}) {
  useEffect(() => {
    if (!video) return;
    const khiNhanPhim = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onDong();
    };
    window.addEventListener('keydown', khiNhanPhim);
    return () => window.removeEventListener('keydown', khiNhanPhim);
  }, [video, onDong]);

  if (!video) return null;

  const coMaNhung = Boolean(video.tiktokVideoId);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onDong}
    >
      <div
        className="relative grid max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-vien bg-noi md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Trình phát 9:16 */}
        <div className="flex items-center justify-center bg-nen p-4 md:col-span-6">
          {coMaNhung ? (
            <iframe
              title={video.title}
              src={`https://www.tiktok.com/embed/v2/${video.tiktokVideoId}`}
              className="aspect-[9/16] w-full max-w-[340px] rounded-xl border-0 bg-black"
              allow="encrypted-media;"
              allowFullScreen
            />
          ) : (
            <div className="flex aspect-[9/16] w-full max-w-[320px] flex-col items-center justify-center rounded-xl border border-vien bg-noi2 p-6 text-center">
              <p className="text-xl font-bold text-chu">Xem trực tiếp trên TikTok</p>
              <p className="mt-3 text-sm leading-relaxed text-mo">
                Video này chưa có mã nhúng trực tiếp hoặc là video mẫu. Nhấn nút bên dưới để mở trang TikTok gốc.
              </p>
              <a
                href={video.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="nut-hong mt-5"
              >
                Mở trên TikTok
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          )}
        </div>

        {/* Thông tin chi tiết */}
        <div className="flex flex-col justify-between p-6 md:col-span-6 md:p-8">
          <div>
            <div className="flex items-center justify-between">
              <span className="nhan-the">{video.category}</span>
              <button
                type="button"
                onClick={onDong}
                aria-label="Đóng cửa sổ"
                className="rounded-full p-1.5 text-mo transition-colors hover:bg-noi2 hover:text-chu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <h2 className="mt-4 text-2xl font-bold leading-tight text-chu">{video.title}</h2>

            <div className="mt-3 flex flex-wrap gap-4 text-sm text-mo">
              <span>Ngày đăng: {video.publishedAt}</span>
              {typeof video.views === 'number' && (
                <span>{video.views.toLocaleString('vi-VN')} lượt xem</span>
              )}
            </div>

            <p className="mt-5 text-sm leading-relaxed text-mo">{video.description}</p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-vien pt-5">
            <a
              href={video.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="nut-hong"
            >
              Xem trên TikTok
              <ExternalLink className="h-4 w-4" />
            </a>
            <button type="button" onClick={() => onChiaSe(video)} className="nut-vien">
              <Share2 className="h-4 w-4" />
              Chia sẻ
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
