import { Link } from 'react-router-dom';
import { ArrowRight, Play, Heart, MessageCircle, Bookmark, Share2, Hash } from 'lucide-react';
import type { SiteData, VideoItem } from '../kieu/kieuDuLieu';
import { TheVideo } from '../thanhphan/video/TheVideo';
import { TieuDeMuc } from '../thanhphan/chung/TieuDeMuc';

/** Khung điện thoại mô phỏng màn hình TikTok — điểm nhấn thương hiệu của trang chủ */
function KhungDienThoai({
  anh,
  tenKenh,
  maKenh,
  loiDan,
}: {
  anh: string;
  tenKenh: string;
  maKenh: string;
  loiDan: string;
}) {
  const bieuTuong = [Heart, MessageCircle, Bookmark, Share2];
  return (
    <div className="relative mx-auto aspect-[9/16] w-[270px] overflow-hidden rounded-[2rem] border-[6px] border-noi2 bg-noi sm:w-[300px]">
      <img
        src={anh}
        alt={`Hình ảnh đại diện thương hiệu ${tenKenh}`}
        className="h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/85" />

      {/* Thanh tab phía trên */}
      <p className="absolute inset-x-0 top-4 text-center text-sm font-semibold text-chu">
        <span className="border-b-2 border-chu pb-1">Dành cho bạn</span>
      </p>

      {/* Cột biểu tượng bên phải */}
      <div className="absolute bottom-24 right-3 flex flex-col items-center gap-5 text-chu" aria-hidden="true">
        {bieuTuong.map((BieuTuong, i) => (
          <BieuTuong key={i} className="h-7 w-7 drop-shadow" />
        ))}
      </div>

      {/* Chú thích phía dưới */}
      <div className="absolute inset-x-4 bottom-5 pr-10 text-chu">
        <p className="text-sm font-bold">{maKenh}</p>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-chu/90">{loiDan}</p>
      </div>
    </div>
  );
}

export function TrangChu({
  duLieuWeb,
  onChonVideo,
  onChiaSeVideo,
}: {
  duLieuWeb: SiteData;
  onChonVideo: (video: VideoItem) => void;
  onChiaSeVideo: (video: VideoItem) => void;
}) {
  const { profile, featuredVideos, categories } = duLieuWeb;

  return (
    <div>
      {/* ===== PHẦN ĐẦU TRANG (HERO) ===== */}
      <section className="border-b border-vien">
        <div className="khung-trang grid items-center gap-12 py-14 lg:grid-cols-12 lg:py-20">
          <div className="hieu-ung-vao lg:col-span-7">
            <h1 className="chu-lech-mau text-5xl font-extrabold leading-[1.05] tracking-tight text-chu sm:text-6xl lg:text-7xl">
              {profile.brandName}
            </h1>
            <p className="mt-6 max-w-xl text-xl font-medium leading-snug text-chu sm:text-2xl">
              {profile.tagline}
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-mo">{profile.shortBio}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/thu-vien-video" className="nut-hong">
                <Play className="h-4 w-4 fill-current" />
                Khám phá video
              </Link>
              <a
                href={profile.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="nut-vien"
              >
                Theo dõi trên TikTok
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <KhungDienThoai
              anh={profile.heroImageUrl}
              tenKenh={profile.brandName}
              maKenh={profile.tiktokHandle}
              loiDan={profile.personality}
            />
          </div>
        </div>
      </section>

      {/* ===== SỐ LIỆU KÊNH ===== */}
      <section className="khung-trang py-10">
        <div className="the grid divide-y divide-vien sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {profile.stats.map((so) => (
            <div key={so.id} className="px-6 py-6">
              <p className="text-sm text-mo">{so.label}</p>
              <p className="mt-2 text-2xl font-bold text-chu sm:text-3xl">{so.value}</p>
              <p className="mt-1 text-xs text-mo/80">Nguồn: {so.source}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== VIDEO NỔI BẬT ===== */}
      {featuredVideos.length > 0 && (
        <section className="khung-trang pb-14 pt-4 lg:pb-20">
          <TieuDeMuc
            tieuDe="Video nổi bật"
            moTa="Những video được chọn lọc từ kênh TikTok."
            hanhDong={
              <Link
                to="/thu-vien-video"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-chu transition-colors hover:text-hong"
              >
                Xem toàn bộ thư viện
                <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-6">
            {featuredVideos.slice(0, 4).map((video) => (
              <TheVideo
                key={video.id}
                video={video}
                onChon={onChonVideo}
                onChiaSe={onChiaSeVideo}
              />
            ))}
          </div>
        </section>
      )}

      {/* ===== CHUYÊN MỤC NỘI DUNG ===== */}
      {categories.length > 0 && (
        <section className="border-t border-vien py-14 lg:py-20">
          <div className="khung-trang">
            <TieuDeMuc
              tieuDe="Chuyên mục nội dung"
              moTa="Chọn một chuyên mục để xem các video cùng chủ đề."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {categories.map((tenMuc) => (
                <Link
                  key={tenMuc}
                  to={`/thu-vien-video?category=${encodeURIComponent(tenMuc)}`}
                  className="the group flex items-center gap-4 p-5 transition-colors hover:border-mo hover:bg-noi2"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-hong/15 text-hong">
                    <Hash className="h-5 w-5" />
                  </span>
                  <span className="text-base font-semibold leading-snug text-chu">{tenMuc}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
