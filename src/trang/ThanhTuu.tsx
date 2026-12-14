import type { SiteData } from '../kieu/kieuDuLieu';
import { TieuDeMuc } from '../thanhphan/chung/TieuDeMuc';

export function ThanhTuu({ duLieuWeb }: { duLieuWeb: SiteData }) {
  const { profile, achievements } = duLieuWeb;

  return (
    <div className="khung-trang py-14 lg:py-20">
      <TieuDeMuc
        tieuDeLon
        tieuDe="Thành tựu & cột mốc"
        moTa="Mọi số liệu và cột mốc dưới đây do chủ kênh cập nhật từ nguồn thực tế, không tự tạo số liệu giả."
      />

      {/* Số liệu hiện tại */}
      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {profile.stats.map((so) => (
          <div key={so.id} className="the p-6">
            <p className="text-sm text-mo">{so.label}</p>
            <p className="mt-3 text-3xl font-bold text-chu">{so.value}</p>
            <p className="mt-2 text-xs text-mo/80">Nguồn: {so.source}</p>
          </div>
        ))}
      </div>

      {/* Hành trình phát triển */}
      <div className="mt-14 border-t border-vien pt-12">
        <h2 className="text-2xl font-bold text-chu">Hành trình phát triển</h2>
        <div className="mt-8 space-y-4">
          {achievements.map((muc) => (
            <article key={muc.id} className="the grid gap-3 p-6 md:grid-cols-12">
              <p className="text-2xl font-extrabold text-hong md:col-span-2">{muc.year}</p>
              <div className="md:col-span-10">
                <h3 className="text-lg font-bold text-chu">{muc.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mo">{muc.description}</p>
                <p className="mt-3 text-xs text-mo/80">Nguồn xác thực: {muc.source}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
