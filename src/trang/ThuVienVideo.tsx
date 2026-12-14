import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Loader2, Film } from 'lucide-react';
import { fetchVideos } from '../dichvu/goiApi';
import type { VideoItem } from '../kieu/kieuDuLieu';
import { TheVideo } from '../thanhphan/video/TheVideo';
import { TieuDeMuc } from '../thanhphan/chung/TieuDeMuc';

const MUC_TAT_CA = 'Tất cả';

export function ThuVienVideo({
  danhMuc,
  onChonVideo,
  onChiaSeVideo,
}: {
  danhMuc: string[];
  onChonVideo: (video: VideoItem) => void;
  onChiaSeVideo: (video: VideoItem) => void;
}) {
  const [thamSo, setThamSo] = useSearchParams();
  const mucBanDau = thamSo.get('category') || MUC_TAT_CA;

  const [tuKhoa, setTuKhoa] = useState('');
  const [mucDangChon, setMucDangChon] = useState(mucBanDau);
  const [trang, setTrang] = useState(1);
  const [danhSachVideo, setDanhSachVideo] = useState<VideoItem[]>([]);
  const [conNua, setConNua] = useState(false);
  const [tongSo, setTongSo] = useState(0);
  const [dangTai, setDangTai] = useState(true);
  const [dangTaiThem, setDangTaiThem] = useState(false);
  const [loi, setLoi] = useState('');

  useEffect(() => {
    const mucTrenLink = thamSo.get('category');
    if (mucTrenLink) setMucDangChon(mucTrenLink);
  }, [thamSo]);

  useEffect(() => {
    let conHieuLuc = true;
    async function taiDuLieu(trangCanTai: number, noiThem: boolean) {
      try {
        if (noiThem) setDangTaiThem(true);
        else setDangTai(true);
        setLoi('');

        const ketQua = await fetchVideos({
          q: tuKhoa,
          category: mucDangChon,
          page: trangCanTai,
          limit: 8,
        });

        if (!conHieuLuc) return;
        setDanhSachVideo((truoc) => (noiThem ? [...truoc, ...ketQua.items] : ketQua.items));
        setConNua(ketQua.pagination.hasMore);
        setTongSo(ketQua.pagination.total);
      } catch (err) {
        if (!conHieuLuc) return;
        setLoi(err instanceof Error ? err.message : 'Không thể tải danh sách video.');
      } finally {
        if (conHieuLuc) {
          setDangTai(false);
          setDangTaiThem(false);
        }
      }
    }

    const hen = setTimeout(() => {
      taiDuLieu(trang, trang > 1);
    }, 200);

    return () => {
      conHieuLuc = false;
      clearTimeout(hen);
    };
  }, [tuKhoa, mucDangChon, trang]);

  function chonDanhMuc(ten: string) {
    setMucDangChon(ten);
    setTrang(1);
    if (ten === MUC_TAT_CA) {
      thamSo.delete('category');
    } else {
      thamSo.set('category', ten);
    }
    setThamSo(thamSo);
  }

  return (
    <div className="khung-trang py-14 lg:py-20">
      <TieuDeMuc
        tieuDeLon
        tieuDe="Thư viện video"
        moTa="Tìm kiếm, lọc theo chuyên mục và xem trực tiếp video nhúng TikTok hoặc mở liên kết gốc."
      />

      {/* Thanh tìm kiếm & bộ lọc */}
      <div className="mt-8 flex flex-col gap-4 border-b border-vien pb-8">
        <div className="relative w-full lg:max-w-md">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-mo" />
          <input
            type="search"
            value={tuKhoa}
            onChange={(e) => {
              setTuKhoa(e.target.value);
              setTrang(1);
            }}
            placeholder="Tìm theo tên hoặc nội dung video..."
            aria-label="Tìm video"
            className="o-nhap !rounded-full !pl-11"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {[MUC_TAT_CA, ...danhMuc].map((ten) => (
            <button
              key={ten}
              type="button"
              onClick={() => chonDanhMuc(ten)}
              aria-pressed={mucDangChon === ten}
              className={mucDangChon === ten ? 'vien-loc-chon' : 'vien-loc'}
            >
              {ten}
            </button>
          ))}
        </div>
      </div>

      {/* Trạng thái đang tải / lỗi / trống / có dữ liệu */}
      {dangTai ? (
        <div className="flex flex-col items-center justify-center py-24 text-mo">
          <Loader2 className="h-7 w-7 animate-spin text-hong" />
          <p className="mt-3 text-sm">Đang tải thư viện video...</p>
        </div>
      ) : loi ? (
        <div className="my-12 rounded-2xl border border-hong/40 bg-hong/10 p-8 text-center">
          <p className="text-sm text-chu">{loi}</p>
        </div>
      ) : danhSachVideo.length === 0 ? (
        <div className="the my-12 flex flex-col items-center justify-center py-20 text-center">
          <Film className="h-8 w-8 text-mo" />
          <p className="mt-3 text-lg font-bold text-chu">Chưa tìm thấy video phù hợp</p>
          <p className="mt-1 text-sm text-mo">Thử đổi từ khóa tìm kiếm hoặc chọn chuyên mục khác.</p>
        </div>
      ) : (
        <>
          <p className="mt-6 text-sm text-mo">
            Hiển thị {danhSachVideo.length} / {tongSo} video
          </p>
          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-6">
            {danhSachVideo.map((video) => (
              <TheVideo
                key={video.id}
                video={video}
                onChon={onChonVideo}
                onChiaSe={onChiaSeVideo}
              />
            ))}
          </div>

          {conNua && (
            <div className="mt-12 text-center">
              <button
                type="button"
                onClick={() => setTrang((t) => t + 1)}
                disabled={dangTaiThem}
                className="nut-vien"
              >
                {dangTaiThem ? 'Đang tải thêm...' : 'Xem thêm video'}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
