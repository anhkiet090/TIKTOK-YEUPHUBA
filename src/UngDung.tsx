import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { fetchSiteData } from './dichvu/goiApi';
import type { SiteData, VideoItem } from './kieu/kieuDuLieu';
import { ThanhDauTrang } from './thanhphan/giaodien/ThanhDauTrang';
import { ChanTrang } from './thanhphan/giaodien/ChanTrang';
import { CuonLenDau } from './thanhphan/giaodien/CuonLenDau';
import { CuaSoVideo } from './thanhphan/video/CuaSoVideo';
import { TroLyPhuBaAI } from './thanhphan/chat/TroLyPhuBaAI';
import { ThongBao, type TrangThaiThongBao } from './thanhphan/chung/ThongBao';
import { TrangChu } from './trang/TrangChu';
import { GioiThieu } from './trang/GioiThieu';
import { ThuVienVideo } from './trang/ThuVienVideo';
import { ThanhTuu } from './trang/ThanhTuu';
import { CongDong } from './trang/CongDong';
import { LienHe } from './trang/LienHe';
import { QuanTri } from './trang/QuanTri';

export function UngDung() {
  const [duLieuWeb, setDuLieuWeb] = useState<SiteData | null>(null);
  const [dangTai, setDangTai] = useState(true);
  const [loi, setLoi] = useState('');
  const [videoDangXem, setVideoDangXem] = useState<VideoItem | null>(null);
  const [thongBao, setThongBao] = useState<TrangThaiThongBao | null>(null);

  const taiDuLieu = useCallback(async () => {
    try {
      setLoi('');
      const duLieu = await fetchSiteData();
      setDuLieuWeb(duLieu);
    } catch (err) {
      setLoi(
        err instanceof Error
          ? err.message
          : 'Không thể kết nối máy chủ API. Hãy chắc chắn Backend đang chạy ở cổng 4000.'
      );
    } finally {
      setDangTai(false);
    }
  }, []);

  useEffect(() => {
    taiDuLieu();
  }, [taiDuLieu]);

  function hienThongBao(loai: 'success' | 'error', noiDung: string) {
    setThongBao({ id: Date.now(), type: loai, message: noiDung });
    setTimeout(() => {
      setThongBao((hienTai) => (hienTai?.message === noiDung ? null : hienTai));
    }, 3500);
  }

  async function chiaSeVideo(video: VideoItem) {
    try {
      if (navigator.share) {
        await navigator.share({ title: video.title, url: video.tiktokUrl });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(video.tiktokUrl);
        hienThongBao('success', 'Đã sao chép liên kết video TikTok!');
      }
    } catch {
      hienThongBao('error', 'Không thể chia sẻ liên kết lúc này.');
    }
  }

  /* ----- Màn hình chờ ----- */
  if (dangTai) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-nen text-chu">
        <Loader2 className="h-8 w-8 animate-spin text-hong" />
        <p className="mt-4 text-lg font-semibold">Đang mở không gian Yêu Phú Ba...</p>
      </div>
    );
  }

  /* ----- Màn hình lỗi kết nối ----- */
  if (loi || !duLieuWeb) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-nen px-5 text-center">
        <h1 className="text-3xl font-bold text-chu">Chưa kết nối được máy chủ dữ liệu</h1>
        <p className="mt-3 max-w-md text-sm text-mo">{loi}</p>
        <button
          type="button"
          onClick={() => {
            setDangTai(true);
            taiDuLieu();
          }}
          className="nut-hong mt-6"
        >
          Thử kết nối lại
        </button>
      </div>
    );
  }

  /* ----- Giao diện chính ----- */
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-nen text-chu">
        <ThanhDauTrang
          tenThuongHieu={duLieuWeb.profile.brandName}
          linkTikTok={duLieuWeb.profile.tiktokUrl}
        />

        <main className="flex-1">
          <Routes>
            <Route
              path="/"
              element={
                <TrangChu
                  duLieuWeb={duLieuWeb}
                  onChonVideo={setVideoDangXem}
                  onChiaSeVideo={chiaSeVideo}
                />
              }
            />
            <Route path="/gioi-thieu" element={<GioiThieu duLieuWeb={duLieuWeb} />} />
            <Route
              path="/thu-vien-video"
              element={
                <ThuVienVideo
                  danhMuc={duLieuWeb.categories}
                  onChonVideo={setVideoDangXem}
                  onChiaSeVideo={chiaSeVideo}
                />
              }
            />
            <Route path="/thanh-tuu" element={<ThanhTuu duLieuWeb={duLieuWeb} />} />
            <Route path="/cong-dong" element={<CongDong duLieuWeb={duLieuWeb} />} />
            <Route path="/lien-he" element={<LienHe duLieuWeb={duLieuWeb} />} />
            <Route path="/admin" element={<QuanTri onLamMoiTrang={taiDuLieu} />} />
          </Routes>
        </main>

        <ChanTrang thongTin={duLieuWeb.profile} />
        <CuonLenDau />
        <TroLyPhuBaAI daCauHinhAI={duLieuWeb.aiConfigured} />
        <CuaSoVideo
          video={videoDangXem}
          onDong={() => setVideoDangXem(null)}
          onChiaSe={chiaSeVideo}
        />
        <ThongBao thongBao={thongBao} onDong={() => setThongBao(null)} />
      </div>
    </BrowserRouter>
  );
}

export default UngDung;
