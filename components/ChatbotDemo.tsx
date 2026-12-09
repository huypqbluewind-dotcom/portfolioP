"use client";

import { useEffect, useMemo, useRef, useState } from "react";

/* ───────────── Kịch bản tư vấn (mô phỏng, chạy hoàn toàn trên trình duyệt) ───────────── */
type Msg = { from: "user" | "bot"; text: string; time: string };
type Intent = "grade" | "fee" | "weak" | "online" | "hesitate" | "phone" | "greet" | "other";
type Lead = {
  id: number;
  page: string;
  name: string;
  grade?: string;
  phone?: string;
  last: string;
  bot?: string;
  history: { from: "user" | "bot"; text: string }[];
  time: string;
  intents: Intent[];
};

const PAGES = ["Cô Minh", "Cô Lan", "Cô Hà"];
const NAMES = ["Phụ huynh An", "Phụ huynh Bình", "Phụ huynh Chi", "Phụ huynh Dung", "Phụ huynh Giang"];

// Số liệu nền của ngày hôm qua (mô phỏng) — phiên demo cộng dồn vào đây
const BASE = { users: 56, phones: 39, feeAsk: 21, weak: 9, newInfo: 14, hesitate: 6, grades: { "Lớp 6": 9, "Lớp 7": 7, "Lớp 2": 5, "Lớp 5": 4 } as Record<string, number> };

const now = () => new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });

// Nhận diện nhiều ý trong cùng một tin nhắn
function detect(text: string): { intents: Intent[]; primary: Intent; grade?: string; phone?: string } {
  const t = text.toLowerCase();
  const out: Intent[] = [];
  const phoneM = text.replace(/[\s.\-]/g, "").match(/(\+?84|0)\d{9}/);
  const g = t.match(/l[oớ]p\s*(\d{1,2})/) || t.match(/^\s*(\d{1,2})\s*$/);
  const grade = g && +g[1] >= 1 && +g[1] <= 12 ? `Lớp ${+g[1]}` : undefined;
  if (phoneM) out.push("phone");
  if (grade) out.push("grade");
  if (/(học phí|hoc phi|giá|bao nhiêu|bao nhieu|tiền|chi phí)/.test(t)) out.push("fee");
  if (/(mất gốc|mat goc|yếu|yeu|kém|kem|không theo kịp|nền tảng|chậm)/.test(t)) out.push("weak");
  if (/(online|trực tuyến|hiệu quả|hieu qua|có tốt|tập trung)/.test(t)) out.push("online");
  if (/(suy nghĩ|suy nghi|để sau|đắt|tham khảo|cân nhắc|hỏi chồng|hỏi vợ|chưa cần)/.test(t)) out.push("hesitate");
  if (!out.length && /(chào|chao|hello|hi\b|alo|tư vấn|tu van)/.test(t)) out.push("greet");
  if (!out.length) out.push("other");
  // Ưu tiên trả lời: SĐT > mất gốc > học phí > online > cân nhắc > lớp
  const order: Intent[] = ["phone", "weak", "fee", "online", "hesitate", "grade", "greet", "other"];
  const primary = order.find((o) => out.includes(o)) ?? "other";
  return { intents: out, primary, grade, phone: phoneM?.[0] };
}

function reply(intent: Intent, grade?: string, hasPhone?: boolean): { text: string; chips: string[] } {
  const ask = hasPhone ? "" : " Ba mẹ cho cô xin SĐT/Zalo để cô gửi lịch học thử phù hợp nhé ạ?";
  switch (intent) {
    case "greet":
      return { text: "Dạ cô chào ba mẹ ạ 💚 Con nhà mình đang học lớp mấy để cô tư vấn lộ trình phù hợp nhất ạ?", chips: ["Lớp 6 ạ", "Lớp 2", "Học phí bao nhiêu?"] };
    case "grade":
      return {
        text: `Dạ ${grade?.toLowerCase()} bên cô có lớp phù hợp rồi ạ! Con học online tại nhà, có giáo viên kèm sát và gửi báo cáo sau mỗi buổi học để ba mẹ nắm tiến độ. Hiện bên cô đang tặng buổi học thử và kiểm tra năng lực miễn phí.${ask}`,
        chips: hasPhone ? ["Học online có hiệu quả không?", "Cảm ơn cô"] : ["Học phí bao nhiêu?", "Con bị mất gốc", "Để mình suy nghĩ thêm", "0912 345 678"],
      };
    case "fee":
      return {
        text: `Dạ học phí tuỳ lộ trình và trình độ hiện tại của con ạ, bên cô có nhiều gói linh hoạt theo tháng. Để báo chính xác, cô cần con làm bài kiểm tra năng lực 15 phút (miễn phí), sau đó cô gửi lộ trình và học phí cụ thể luôn ạ.${ask}`,
        chips: hasPhone ? ["Cảm ơn cô"] : ["Con bị mất gốc", "Để mình suy nghĩ thêm", "0912 345 678"],
      };
    case "weak":
      return {
        text: `Dạ ba mẹ đừng lo ạ, nhiều bạn mất gốc học lại từ nền tảng chỉ sau 1–2 tháng là theo kịp lớp 🌱 Bài kiểm tra miễn phí sẽ chỉ ra con hổng phần nào, rồi giáo viên xây lộ trình riêng cho con.${ask}`,
        chips: hasPhone ? ["Cảm ơn cô"] : ["Học online có hiệu quả không?", "0912 345 678"],
      };
    case "online":
      return {
        text: `Dạ câu hỏi rất đúng ạ! Lớp nhỏ, giáo viên tương tác trực tiếp và nhắc con tập trung, sau mỗi buổi ba mẹ nhận báo cáo chi tiết. Ba mẹ cứ cho con học thử 1 buổi miễn phí để tự đánh giá ạ.${ask}`,
        chips: hasPhone ? ["Cảm ơn cô"] : ["Để mình suy nghĩ thêm", "0912 345 678"],
      };
    case "hesitate":
      return {
        text: `Dạ cô hiểu ạ, chọn lớp cho con thì ba mẹ cần cân nhắc kỹ 💚 Buổi học thử hoàn toàn miễn phí và không ràng buộc, ba mẹ xem con có hợp không rồi mới quyết định. Cô giữ giúp ba mẹ 1 suất trong tuần này nhé?${ask}`,
        chips: hasPhone ? ["Cảm ơn cô"] : ["Ok cô, giữ giúp mình", "0912 345 678"],
      };
    case "phone":
      return {
        text: "Dạ cô đã nhận SĐT rồi ạ 🎉 Bộ phận tư vấn sẽ gọi cho ba mẹ trong 15 phút để xếp lịch kiểm tra năng lực và học thử cho con. Cảm ơn ba mẹ đã tin tưởng ạ!",
        chips: ["Học online có hiệu quả không?", "Cảm ơn cô"],
      };
    default:
      return {
        text: hasPhone
          ? "Dạ cô ghi nhận rồi ạ, tư vấn viên sẽ trao đổi chi tiết hơn khi gọi cho ba mẹ nhé 💚"
          : "Dạ để cô tư vấn chính xác, ba mẹ cho cô biết con đang học lớp mấy và đang gặp khó khăn ở phần nào ạ?",
        chips: hasPhone ? ["Cảm ơn cô"] : ["Lớp 6 ạ", "Con bị mất gốc", "Học phí bao nhiêu?"],
      };
  }
}

const OPENING: Msg = { from: "bot", text: "Dạ cô chào ba mẹ ạ 💚 Cô có thể giúp gì cho ba mẹ về việc học tiếng Anh của con ạ?", time: "" };

/* ───────────── Component ───────────── */
export default function ChatbotDemo() {
  const [msgs, setMsgs] = useState<Msg[]>([OPENING]);
  const [chips, setChips] = useState<string[]>(["Tư vấn lớp 6 cô", "Học phí bao nhiêu?", "Con bị mất gốc"]);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [leads, setLeads] = useState<Lead[]>([]);
  const [cur, setCur] = useState<Lead>({ id: 1, page: PAGES[0], name: NAMES[0], last: "", history: [], time: "", intents: [] });
  const [tab, setTab] = useState<"live" | "daily" | "ai">("live");
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    box.current?.scrollTo({ top: box.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing]);

  // đồng bộ khách hiện tại vào danh sách thông báo Telegram
  const pushLead = (l: Lead) =>
    setLeads((xs) => {
      const i = xs.findIndex((x) => x.id === l.id);
      if (i === -1) return [l, ...xs];
      const copy = [...xs];
      copy[i] = l;
      return copy;
    });

  const send = (text: string) => {
    const t = text.trim();
    if (!t || typing) return;
    const time = now();
    setMsgs((m) => [...m, { from: "user", text: t, time }]);
    setInput("");
    setChips([]);
    const d = detect(t);
    const grade = d.grade ?? cur.grade;
    const phone = d.phone ?? cur.phone;
    const next: Lead = { ...cur, grade, phone, last: t, time, history: [...cur.history, { from: "user", text: t }], intents: [...new Set([...cur.intents, ...d.intents])] };
    setCur(next);
    pushLead(next);
    if (tab !== "live") setTab("live");

    setTyping(true);
    const r = reply(d.primary, grade, !!phone && d.primary !== "phone");
    // Có nhắc lớp kèm ý khác: xác nhận lớp trước rồi trả lời ý chính
    if (d.grade && d.primary !== "grade" && d.primary !== "phone") r.text = `Dạ ${d.grade.toLowerCase()} bên cô có lớp phù hợp rồi ạ! ` + r.text.replace(/^Dạ (\S)/, (_, c: string) => c.toUpperCase());
    setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, { from: "bot", text: r.text, time: now() }]);
      setChips(r.chips);
      const withBot: Lead = { ...next, bot: r.text, time: now(), history: [...next.history, { from: "bot", text: r.text }] };
      setCur((c) => (c.id === next.id ? withBot : c));
      pushLead(withBot);
    }, 900 + Math.min(r.text.length * 8, 1200));
  };

  const newCustomer = () => {
    const id = cur.id + 1;
    setCur({ id, page: PAGES[id % PAGES.length], name: NAMES[(id - 1) % NAMES.length], last: "", history: [], time: "", intents: [] });
    setMsgs([OPENING]);
    setChips(["Lớp 2", "Học online có hiệu quả không?", "Học phí bao nhiêu?"]);
  };

  // Thống kê = số liệu nền + phiên demo
  const stats = useMemo(() => {
    const active = leads.length;
    const phones = leads.filter((l) => l.phone).length;
    const users = BASE.users + active;
    const ph = BASE.phones + phones;
    const grades = { ...BASE.grades };
    leads.forEach((l) => l.grade && (grades[l.grade] = (grades[l.grade] ?? 0) + 1));
    const topGrades = Object.entries(grades).sort((a, b) => b[1] - a[1]).slice(0, 3);
    const has = (i: Intent) => leads.filter((l) => l.intents.includes(i)).length;
    const noPhone = leads.filter((l) => !l.phone);
    const pages = PAGES.map((p) => {
      const ls = leads.filter((l) => l.page === p);
      return { p, chats: ls.length, phones: ls.filter((l) => l.phone).length };
    }).filter((x) => x.chats);
    return {
      users, ph, cr: (ph / users) * 100, topGrades, pages,
      feeAsk: BASE.feeAsk + has("fee"),
      weak: BASE.weak + has("weak"),
      newInfo: BASE.newInfo + noPhone.filter((l) => !l.intents.includes("hesitate")).length,
      hesitate: BASE.hesitate + noPhone.filter((l) => l.intents.includes("hesitate")).length,
      hot: leads.filter((l) => l.phone && (l.intents.includes("fee") || l.intents.includes("weak"))).length + 4,
    };
  }, [leads]);

  return (
    <div className="grid items-start gap-5 lg:grid-cols-2">
      {/* ───── Messenger ───── */}
      <div className="mx-auto w-full max-w-[420px]">
        <div className="rounded-[38px] border border-white/15 bg-[#05070c] p-2 shadow-[0_40px_120px_-30px_rgba(91,140,255,0.45)]">
          <div className="flex h-[620px] flex-col overflow-hidden rounded-[30px] bg-white text-[#050505]">
            <div className="flex items-center gap-2.5 border-b border-black/[0.08] px-4 py-3">
              <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-[#ffb347] to-[#ff6a88] text-sm font-extrabold text-white">{cur.page.split(" ")[1][0]}</div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[15px] font-bold leading-tight">{cur.page} · Tiếng Anh cho con</p>
                <p className="flex items-center gap-1 text-[11.5px] text-[#65676b]">
                  <span className="h-2 w-2 rounded-full bg-[#31a24c]" /> AI trả lời ngay · 24/7
                </p>
              </div>
              <button onClick={newCustomer} className="shrink-0 rounded-full bg-[#f0f2f5] px-3 py-1.5 text-[11.5px] font-semibold hover:bg-[#e4e6eb]">
                Khách mới
              </button>
            </div>

            <div ref={box} className="flex-1 space-y-2 overflow-y-auto px-3 py-4">
              <p className="pb-1 text-center text-[11px] text-[#65676b]">Bạn đang nhắn với tư cách: {cur.name}</p>
              {msgs.map((m, i) => (
                <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[80%] whitespace-pre-wrap px-3.5 py-2 text-[14px] leading-snug ${
                      m.from === "user" ? "rounded-[18px] rounded-br-md bg-[#0084ff] text-white" : "rounded-[18px] rounded-bl-md bg-[#f0f2f5]"
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex">
                  <div className="flex gap-1 rounded-[18px] bg-[#f0f2f5] px-4 py-3">
                    {[0, 1, 2].map((i) => (
                      <span key={i} className="h-2 w-2 animate-bounce rounded-full bg-[#8a8d91]" style={{ animationDelay: `${i * 0.15}s` }} />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {chips.length > 0 && !typing && (
              <div className="flex gap-1.5 overflow-x-auto px-3 pb-2 [scrollbar-width:none]">
                {chips.map((c) => (
                  <button key={c} onClick={() => send(c)} className="shrink-0 rounded-full border border-[#0084ff] px-3 py-1.5 text-[13px] font-semibold text-[#0084ff] hover:bg-[#0084ff]/5">
                    {c}
                  </button>
                ))}
              </div>
            )}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2 border-t border-black/[0.08] px-3 py-2.5"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Nhập tin nhắn, vd: con lớp 7 học phí sao cô"
                className="min-w-0 flex-1 rounded-full bg-[#f0f2f5] px-4 py-2 text-[16px] outline-none placeholder:text-[13px] placeholder:text-[#8a8d91] sm:text-[14px]"
              />
              <button disabled={!input.trim() || typing} className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-[#0084ff] disabled:opacity-30" aria-label="Gửi">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M3 20.5V14l9-2-9-2V3.5L22 12 3 20.5z" /></svg>
              </button>
            </form>
          </div>
        </div>
        <p className="mt-3 text-center text-xs text-muted">Bấm gợi ý hoặc tự gõ như phụ huynh thật. Thử gửi một SĐT để xem lead được chốt.</p>
      </div>

      {/* ───── Telegram ───── */}
      <div className="overflow-hidden rounded-[26px] border border-white/10 bg-[#0e1621]">
        <div className="flex items-center gap-3 border-b border-white/[0.06] bg-[#17212b] px-4 py-3">
          <div className="grid h-10 w-10 place-items-center rounded-full bg-[#e5533d] text-base font-bold text-white">G</div>
          <div className="min-w-0 flex-1">
            <p className="text-[15px] font-bold">Demo_Chatpage</p>
            <p className="text-[11.5px] text-[#6c7883]">bot · báo lead & báo cáo tự động</p>
          </div>
          <span className="chip !py-1 text-[10.5px] text-good">
            <span className="live-dot h-1.5 w-1.5 rounded-full bg-good" /> Live
          </span>
        </div>
        <div className="flex gap-1 border-b border-white/[0.06] bg-[#17212b] px-3 pb-2 text-[12.5px] font-semibold">
          {([
            ["live", `Thông báo lead${leads.length ? ` (${leads.length})` : ""}`],
            ["daily", "Báo cáo 8h sáng"],
            ["ai", "AI Marketing Report"],
          ] as const).map(([k, l]) => (
            <button key={k} onClick={() => setTab(k)} className={`rounded-lg px-3 py-1.5 transition ${tab === k ? "bg-[#2b5278] text-white" : "text-[#6c7883] hover:text-white"}`}>
              {l}
            </button>
          ))}
        </div>

        <div className="h-[440px] space-y-3 sm:h-[520px] overflow-y-auto bg-[#0e1621] bg-[radial-gradient(circle_at_20%_10%,rgba(91,140,255,0.08),transparent_40%)] p-4">
          {tab === "live" &&
            (leads.length === 0 ? (
              <div className="grid h-full place-items-center text-center">
                <div>
                  <p className="text-3xl">💬</p>
                  <p className="mt-2 text-sm font-semibold">Chưa có khách mới</p>
                  <p className="mt-1 max-w-[260px] text-[12.5px] text-[#6c7883]">Nhắn thử ở khung Messenger, mỗi tin nhắn sẽ được đẩy về đây kèm trạng thái SĐT.</p>
                </div>
              </div>
            ) : (
              leads.map((l) => <LeadCard key={l.id} l={l} />)
            ))}

          {tab === "daily" && (
            <TgBubble time="8:00">
              <p className="font-bold">🌅 Báo cáo tự động 8h sáng</p>
              <div className="mt-2 space-y-0.5">
                <p>💬 Tổng user nhắn: <b>{stats.users}</b></p>
                <p>📱 Tổng SĐT thu được: <b>{stats.ph}</b></p>
                <p>🎯 Tỷ lệ chuyển đổi: <b>{stats.cr.toLocaleString("vi-VN", { maximumFractionDigits: 1 })}%</b></p>
                <p>📚 Lớp nhiều nhất: {stats.topGrades.map(([g, n]) => `${g} (${n})`).join(", ")}</p>
              </div>
              {stats.pages.length > 0 && (
                <>
                  <p className="mt-3 font-bold">🏆 Top pages (phiên demo):</p>
                  {stats.pages.map((x, i) => (
                    <p key={x.p}>
                      {i + 1}. {x.p}: {x.chats} chat, {x.phones} SĐT ({Math.round((x.phones / x.chats) * 100)}%)
                    </p>
                  ))}
                </>
              )}
            </TgBubble>
          )}

          {tab === "ai" && (
            <TgBubble time="7:30">
              <p className="font-bold">Growdemy AI Marketing Report</p>
              <p className="text-[#6c7883]">Tự động lúc 07:30</p>
              <p className="mt-3 font-bold">TỔNG QUAN</p>
              <p>- Hội thoại phân tích: {stats.users}</p>
              <p>- SĐT thu được: {stats.ph}</p>
              <p>- CR Inbox → SĐT: {stats.cr.toLocaleString("vi-VN", { maximumFractionDigits: 1 })}%</p>
              <p>- Lead tiềm năng cao: {stats.hot}</p>
              <p className="mt-3 font-bold">INSIGHT NỔI BẬT</p>
              <p>- Khách hỏi học phí: {stats.feeAsk}</p>
              <p>- Học sinh mất gốc/yếu nền tảng: {stats.weak}</p>
              {stats.topGrades.slice(0, 2).map(([g, n]) => (
                <p key={g}>- {g}: {n}</p>
              ))}
              <p className="mt-3 font-bold">NGUYÊN NHÂN CHƯA CÓ SĐT</p>
              <p>- Khách mới hỏi thông tin, chưa đến điểm chuyển đổi: {stats.newInfo}</p>
              <p>- Khách còn cân nhắc: {stats.hesitate}</p>
              <p className="mt-3 font-bold">ĐỀ XUẤT MARKETING</p>
              <p>- {stats.weak >= stats.feeAsk / 2 ? "Test hook “mất gốc”, kiểm tra năng lực miễn phí và lộ trình nền tảng." : "Đẩy creative so sánh học phí – giá trị nhận được."}</p>
              <p>- Tối ưu kịch bản trả lời học phí/lịch học để tăng tỷ lệ chuyển đổi ở lead ấm.</p>
            </TgBubble>
          )}
        </div>
        <p className="border-t border-white/[0.06] px-4 py-2.5 text-[11.5px] text-[#6c7883]">
          Số liệu nền là mô phỏng; mỗi khách bạn nhắn thử được cộng thẳng vào báo cáo.
        </p>
      </div>
    </div>
  );
}

function TgBubble({ children, time }: { children: React.ReactNode; time: string }) {
  return (
    <div className="max-w-[92%] rounded-2xl rounded-tl-md bg-[#182533] px-3.5 py-2.5 text-[13.5px] leading-relaxed text-[#f5f5f5]">
      <p className="mb-1 text-[13px] font-bold text-[#e5533d]">Demo_Chatpage</p>
      {children}
      <p className="mt-1 text-right text-[11px] text-[#6c7883]">{time} AM</p>
    </div>
  );
}

function LeadCard({ l }: { l: Lead }) {
  const hist = useRef<HTMLDivElement>(null);
  useEffect(() => {
    hist.current?.scrollTo({ top: hist.current.scrollHeight, behavior: "smooth" });
  }, [l.history.length]);
  return (
    <div className="max-w-[92%] animate-[fadein_.3s_ease] rounded-2xl rounded-tl-md bg-[#182533] px-3.5 py-2.5 text-[13.5px] leading-relaxed text-[#f5f5f5]">
      <p className="mb-1 text-[13px] font-bold text-[#e5533d]">Demo_Chatpage</p>
      <p>
        🏫 <b>{l.page}</b> | {l.phone ? <span className="font-bold text-good">✅ Đã có SĐT</span> : "⏳ Chưa có SĐT"}
      </p>
      <p>👤 {l.name} | {l.grade ?? "Chưa rõ lớp"}</p>
      {l.phone && <p>📞 {l.phone.replace(/(\d{4})(\d{3})(\d+)/, "$1 $2 $3")}</p>}
      <div className="my-1.5 h-px bg-white/10" />
      <div ref={hist} className="max-h-[300px] space-y-1.5 overflow-y-auto pr-1 [scrollbar-width:thin]">
        {l.history.map((h, i) => (
          <div key={i} className={h.from === "user" && i > 0 ? "border-t border-white/[0.06] pt-1.5" : ""}>
            <p className={h.from === "user" ? "font-semibold text-white" : "text-white/80"}>
              {h.from === "user" ? "👤 " : "🤖 "}
              {h.text}
            </p>
          </div>
        ))}
        {l.history[l.history.length - 1]?.from === "user" && <p className="text-[12.5px] italic text-[#6c7883]">🤖 Đang soạn câu trả lời…</p>}
      </div>
      {l.intents.filter((i) => i !== "other" && i !== "phone" && i !== "grade" && i !== "greet").length > 0 && (
        <p className="mt-1 text-[12px] text-[#6ab3f3]">
          #{l.intents.filter((i) => ["fee", "weak", "online", "hesitate"].includes(i)).map((i) => ({ fee: "hoi_hoc_phi", weak: "mat_goc", online: "hoi_online", hesitate: "can_nhac" } as Record<string, string>)[i]).join(" #")}
        </p>
      )}
      <div className="my-1.5 h-px bg-white/10" />
      <p className="text-[12px] text-[#6c7883]">🕐 Cập nhật {l.time} · ↩️ Reply để nhắn khách</p>
      <style>{`@keyframes fadein{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}`}</style>
    </div>
  );
}
