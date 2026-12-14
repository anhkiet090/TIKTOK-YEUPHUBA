import { Play, Share2, ExternalLink } from 'lucide-react';
import type { VideoItem } from '../../kieu/kieuDuLieu';

/** Thẻ video tỷ lệ 9:16 giống lưới video trên hồ sơ TikTok */
export function TheVideo({
  video,
  onChon,
  onChiaSe,
}: {
  video: VideoItem;
  onChon: (video: VideoItem) => void;
  onChiaSe: (video: VideoItem) => void;
}) {
  const luotXem =
    typeof video.views === 'number' ? video.views.toLocaleString('vi-VN') : null;

  return (
    <article className="group flex flex-col">
      {/* Khung hình dọc 9:16 */}
      <button
        type="button"
        onClick={() => onChon(video)}
        aria-label={`Xem video ${video.title}`}
        className="relative aspect-[9/16] w-full overflow-hidden rounded-xl border border-vien bg-noi text-left transition-colors group-hover:border-mo"
      >
        {video.thumbnailUrl ? (
          <img
            src={video.thumbnailUrl}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs text-mo">
            Chưa có ảnh bìa
          </div>
        )}

        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/85 to-transparent" />

        <div className="absolute left-3 top-3 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-medium text-chu backdrop-blur-sm">
            {video.category}
          </span>
          {video.featured && (
            <span className="rounded-full bg-hong px-2.5 py-1 text-[11px] font-semibold text-chu">
              Nổi bật
            </span>
          )}
        </div>

        <span className="absolute inset-0 m-auto flex h-14 w-14 items-center justify-center rounded-full bg-black/45 text-chu opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
          <Play className="ml-0.5 h-6 w-6 fill-current" />
        </span>

        <div className="absolute inset-x-3 bottom-3 flex items-center gap-1.5 text-sm font-semibold text-chu">
          <Play className="h-4 w-4 fill-current" aria-hidden="true" />
          {luotXem ?? 'Video TikTok'}
        </div>
      </button>

      {/* Thông tin dưới thẻ */}
      <div className="mt-3 flex flex-1 flex-col">
        <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-chu sm:text-base">
          {video.title}
        </h3>
        <p className="mt-1 text-xs text-mo">{video.publishedAt}</p>

        <div className="mt-3 flex items-center gap-4 text-xs">
          <button
            type="button"
            onClick={() => onChiaSe(video)}
            aria-label={`Chia sẻ ${video.title}`}
            className="inline-flex items-center gap-1.5 text-mo transition-colors hover:text-chu"
          >
            <Share2 className="h-3.5 w-3.5" />
            Chia sẻ
          </button>
          <a
            href={video.tiktokUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-ngoc transition-colors hover:text-chu"
          >
            Mở TikTok
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>
    </article>
  );
}
