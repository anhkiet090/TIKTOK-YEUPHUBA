import type { SiteData } from '../kieu/kieuDuLieu';
import { TieuDeMuc } from '../thanhphan/chung/TieuDeMuc';

export function GioiThieu({ duLieuWeb }: { duLieuWeb: SiteData }) {
  const { profile, achievements } = duLieuWeb;

  return (
    <div className="khung-trang py-14 lg:py-20">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="aspect-[4/5] overflow-hidden rounded-2xl border border-vien bg-noi lg:sticky lg:top-24">
            <img
              src={profile.avatarImageUrl}
              alt={`Chủ kênh ${profile.brandName}`}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <TieuDeMuc tieuDeLon tieuDe={`Câu chuyện của ${profile.brandName}`} />
          <p className="mt-6 text-base leading-relaxed text-mo">{profile.story}</p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <div className="the p-6">
              <h2 className="text-lg font-bold text-chu">Định hướng sáng tạo</h2>
              <p className="mt-2 text-sm leading-relaxed text-mo">{profile.creativeDirection}</p>
            </div>
            <div className="the p-6">
              <h2 className="text-lg font-bold text-chu">Cá tính thương hiệu</h2>
              <p className="mt-2 text-sm leading-relaxed text-mo">{profile.personality}</p>
            </div>
          </div>

          {achievements.length > 0 && (
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-chu">Cột mốc đáng nhớ</h2>
              <ol className="mt-6 space-y-6 border-l border-vien pl-6">
                {achievements.map((muc) => (
                  <li key={muc.id} className="relative">
                    <span className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full bg-hong" />
                    <p className="text-sm font-semibold text-ngoc">{muc.year}</p>
                    <h3 className="mt-1 text-lg font-bold text-chu">{muc.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-mo">{muc.description}</p>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
