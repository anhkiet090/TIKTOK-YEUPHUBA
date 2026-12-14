import { ArrowUpRight } from 'lucide-react';
import type { SiteData } from '../kieu/kieuDuLieu';
import { TieuDeMuc } from '../thanhphan/chung/TieuDeMuc';

export function CongDong({ duLieuWeb }: { duLieuWeb: SiteData }) {
  const { profile } = duLieuWeb;

  return (
    <div className="khung-trang py-14 lg:py-20">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <TieuDeMuc tieuDeLon tieuDe={`Cộng đồng ${profile.brandName}`} />
          <p className="mt-5 text-base leading-relaxed text-mo">
            Không gian dành cho những người đồng điệu với nhịp kể chuyện mộc mạc và tinh tế. Theo dõi các kênh chính thức để không bỏ lỡ video mới và các buổi giao lưu cùng {profile.brandName}.
          </p>
          <a
            href={profile.tiktokUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="nut-hong mt-8"
          >
            Tham gia trên TikTok
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
          {profile.socialLinks.map((mang) => {
            const coLink = Boolean(mang.url);
            return (
              <div key={mang.platform} className="the flex flex-col justify-between p-6">
                <div>
                  <p className="text-sm font-semibold text-ngoc">{mang.platform}</p>
                  <h2 className="mt-2 text-lg font-bold leading-snug text-chu">{mang.label}</h2>
                </div>
                {coLink ? (
                  <a
                    href={mang.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-hong transition-colors hover:text-chu"
                  >
                    Truy cập kênh <ArrowUpRight className="h-4 w-4" />
                  </a>
                ) : (
                  <span className="mt-6 text-sm text-mo">Đang cập nhật liên kết</span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
