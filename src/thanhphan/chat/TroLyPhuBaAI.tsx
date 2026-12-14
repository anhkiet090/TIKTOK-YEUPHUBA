import { useState, useRef, useEffect } from 'react';
import { X, Send, Sparkles, AlertTriangle } from 'lucide-react';
import { sendChatMessage } from '../../dichvu/goiApi';
import type { ChatMessage } from '../../kieu/kieuDuLieu';
import { TRO_LY_AI } from '../../cauhinh/noiDung';

const TIN_NHAN_CHAO: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  content: TRO_LY_AI.loiChao,
};

export function TroLyPhuBaAI({ daCauHinhAI }: { daCauHinhAI: boolean }) {
  const [dangMo, setDangMo] = useState(false);
  const [oNhap, setONhap] = useState('');
  const [dangTai, setDangTai] = useState(false);
  const [tinNhan, setTinNhan] = useState<ChatMessage[]>(() => {
    try {
      const daLuu = sessionStorage.getItem(TRO_LY_AI.khoaLuuTru);
      if (daLuu) {
        const mang = JSON.parse(daLuu);
        if (Array.isArray(mang) && mang.length > 0) return mang;
      }
    } catch {
      // Bỏ qua nếu sessionStorage không khả dụng
    }
    return [TIN_NHAN_CHAO];
  });

  const cuoiDanhSach = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      sessionStorage.setItem(TRO_LY_AI.khoaLuuTru, JSON.stringify(tinNhan.slice(-20)));
    } catch {
      // Bỏ qua lỗi lưu trữ
    }
    cuoiDanhSach.current?.scrollIntoView({ behavior: 'smooth' });
  }, [tinNhan, dangMo]);

  async function guiTinNhan(noiDungGui?: string) {
    const cauHoi = (noiDungGui ?? oNhap).trim();
    if (!cauHoi || dangTai) return;

    const tinNguoiDung: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: cauHoi,
    };

    const danhSachMoi = [...tinNhan, tinNguoiDung];
    setTinNhan(danhSachMoi);
    if (!noiDungGui) setONhap('');
    setDangTai(true);

    try {
      const lichSu = danhSachMoi
        .filter((m) => !m.isError && m.id !== 'welcome')
        .slice(-8)
        .map((m) => ({ role: m.role, content: m.content }));

      const traLoi = await sendChatMessage(cauHoi, lichSu);
      setTinNhan((truoc) => [
        ...truoc,
        { id: `a-${Date.now()}`, role: 'assistant', content: traLoi },
      ]);
    } catch (err) {
      const loi =
        err instanceof Error ? err.message : `Không thể kết nối tới ${TRO_LY_AI.ten} lúc này.`;
      setTinNhan((truoc) => [
        ...truoc,
        { id: `err-${Date.now()}`, role: 'assistant', content: loi, isError: true },
      ]);
    } finally {
      setDangTai(false);
    }
  }

  return (
    <>
      {/* Nút chat nổi cố định */}
      <button
        type="button"
        onClick={() => setDangMo((truoc) => !truoc)}
        aria-label={`Mở trợ lý ${TRO_LY_AI.ten}`}
        aria-expanded={dangMo}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-hong px-5 py-3 text-sm font-semibold text-chu shadow-2xl shadow-hong/20 transition-colors hover:bg-hongDam"
      >
        <Sparkles className="h-4 w-4" />
        {TRO_LY_AI.ten}
      </button>

      {/* Cửa sổ hội thoại */}
      {dangMo && (
        <section
          aria-label={`Cửa sổ trò chuyện ${TRO_LY_AI.ten}`}
          className="fixed bottom-20 right-4 z-50 flex h-[540px] max-h-[75vh] w-[calc(100vw-2rem)] max-w-md flex-col overflow-hidden rounded-2xl border border-vien bg-noi shadow-2xl sm:right-6"
        >
          {/* Đầu cửa sổ chat */}
          <div className="flex items-center justify-between border-b border-vien bg-noi2 px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="chu-lech-mau flex h-9 w-9 items-center justify-center rounded-full bg-nen text-sm font-extrabold text-chu">
                PB
              </div>
              <div>
                <h3 className="text-sm font-semibold text-chu">{TRO_LY_AI.ten}</h3>
                <p className="text-xs text-mo">
                  {daCauHinhAI ? 'Đang sẵn sàng' : 'Chờ cấu hình API AI ở máy chủ'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setDangMo(false)}
              aria-label="Đóng cửa sổ chat"
              className="rounded-full p-1.5 text-mo transition-colors hover:bg-vien hover:text-chu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {!daCauHinhAI && (
            <div className="flex items-start gap-2 border-b border-vien bg-hong/10 px-4 py-2.5 text-xs text-chu">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-hong" />
              <span>
                Chưa kết nối API AI thực tế (GEMINI_API_KEY / OPENAI_API_KEY trong .env). Chatbot sẽ không giả lập câu trả lời.
              </span>
            </div>
          )}

          {/* Danh sách tin nhắn */}
          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {tinNhan.map((tn) => (
              <div
                key={tn.id}
                className={`flex ${tn.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    tn.role === 'user'
                      ? 'rounded-br-md bg-hong text-chu'
                      : tn.isError
                        ? 'rounded-bl-md border border-hong/40 bg-hong/10 text-chu'
                        : 'rounded-bl-md bg-noi2 text-chu'
                  }`}
                >
                  {tn.content}
                </div>
              </div>
            ))}

            {dangTai && (
              <div className="flex justify-start">
                <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md bg-noi2 px-4 py-3 text-xs text-mo">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-mo" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-mo [animation-delay:120ms]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-mo [animation-delay:240ms]" />
                  <span className="ml-1">Đang soạn câu trả lời...</span>
                </div>
              </div>
            )}
            <div ref={cuoiDanhSach} />
          </div>

          {/* Gợi ý nhanh */}
          <div className="flex flex-wrap gap-2 border-t border-vien px-3 py-2.5">
            {TRO_LY_AI.goiYNhanh.map((goiY) => (
              <button
                key={goiY}
                type="button"
                onClick={() => guiTinNhan(goiY)}
                disabled={dangTai}
                className="rounded-full border border-vien px-3 py-1 text-xs text-mo transition-colors hover:border-chu hover:text-chu disabled:opacity-50"
              >
                {goiY}
              </button>
            ))}
          </div>

          {/* Ô nhập liệu */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              guiTinNhan();
            }}
            className="flex items-center gap-2 border-t border-vien p-3"
          >
            <input
              type="text"
              value={oNhap}
              onChange={(e) => setONhap(e.target.value)}
              placeholder={`Hỏi ${TRO_LY_AI.ten}...`}
              className="o-nhap !rounded-full !py-2.5"
            />
            <button
              type="submit"
              disabled={dangTai || !oNhap.trim()}
              aria-label="Gửi tin nhắn"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-hong text-chu transition-colors hover:bg-hongDam disabled:opacity-40"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </section>
      )}
    </>
  );
}
