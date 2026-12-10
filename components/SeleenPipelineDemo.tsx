"use client";

import { useEffect, useRef, useState } from "react";

/* ───────────── Dữ liệu mô phỏng: video TikTok của kênh shop ───────────── */
type Item = { code: string; label: string; prices: number[]; stock: number };
type Video = {
  id: string;
  caption: string;
  ratio: "9:16" | "16:9";
  hue: number; // màu nền thumbnail
  items: Item[];
};

const VIDEOS: Video[] = [
  { id: "v1", caption: "Set đi biển mới về 🌊 WT0290 - WB0239", ratio: "9:16", hue: 195, items: [{ code: "WT0290", label: "ÁO", prices: [280000], stock: 24 }, { code: "WB0239", label: "QUẦN", prices: [260000], stock: 18 }] },
  { id: "v2", caption: "Đầm maxi hoa nhí đi chơi cuối tuần WD0112", ratio: "9:16", hue: 330, items: [{ code: "WD0112", label: "ĐẦM", prices: [420000], stock: 31 }] },
  { id: "v3", caption: "Lookbook BST Thu 🍂 WT0301 WT0302 WB0240 WD0115", ratio: "16:9", hue: 30, items: [{ code: "WT0301", label: "ÁO", prices: [290000], stock: 12 }, { code: "WT0302", label: "ÁO", prices: [290000], stock: 9 }, { code: "WB0240", label: "QUẦN", prices: [310000], stock: 14 }, { code: "WD0115", label: "ĐẦM", prices: [450000], stock: 7 }] },
  { id: "v4", caption: "Sơ mi linen mặc là mát WT0288", ratio: "9:16", hue: 150, items: [{ code: "WT0288", label: "ÁO", prices: [250000, 270000], stock: 20 }] },
  { id: "v5", caption: "Outfit đi làm thanh lịch WT0295 - WB0233", ratio: "9:16", hue: 260, items: [{ code: "WT0295", label: "ÁO", prices: [300000], stock: 16 }, { code: "WB0233", label: "QUẦN", prices: [280000], stock: 2 }] },
];

const STEPS = [
  { t: "Lấy video & caption", d: "Video mới trên kênh TikTok" },
  { t: "Tách mã, tra giá & tồn kho", d: "Đối chiếu với web shop" },
  { t: "Tải video gốc", d: "Bản gốc chất lượng cao" },
  { t: "Vẽ khung giá & ghép video", d: "Tự động theo giá thật" },
  { t: "Đăng Facebook Page", d: "Kèm nút Shop now" },
  { t: "Tạo ad từ chính bài đăng", d: "Gắn UTM đo đơn thật" },
];

type State = "idle" | "running" | "done" | "held" | "skipped";
type Result = { state: State; step: number; reason?: string; price?: number[]; link?: string; adId?: string };

const fmt = (n: number) => n.toLocaleString("vi-VN") + "đ";
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const clock = () => new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit", second: "2-digit" });

// Luật giữ lại / bỏ qua — giống script thật
function check(v: Video): { hold?: string; skip?: string } {
  const codes = v.items.map((i) => i.code);
  if (!codes.length) return { hold: "Caption không có mã sản phẩm" };
  if (/lookbook|bst|7 days/i.test(v.caption)) return { hold: "Caption có “Lookbook/BST” — cần người chọn sản phẩm" };
  if (codes.length > 3) return { hold: `Có ${codes.length} mã (tối đa 3)` };
  if (v.ratio !== "9:16") return { hold: `Khung hình ${v.ratio}, không phải 9:16` };
  const multi = v.items.find((i) => i.prices.length > 1);
  if (multi) return { hold: `${multi.code} có ${multi.prices.length} mức giá — chọn giá để in` };
  const low = v.items.find((i) => i.stock < 5);
  if (low) return { skip: `${low.code} sắp hết hàng (còn ${low.stock}) — không chạy ads` };
  return {};
}

export default function SeleenPipelineDemo() {
  const [res, setRes] = useState<Record<string, Result>>({});
  const [log, setLog] = useState<{ t: string; m: string; c?: string }[]>([]);
  const [running, setRunning] = useState(false);
  const [sel, setSel] = useState<string>("v1");
  const logRef = useRef<HTMLDivElement>(null);
  const stop = useRef(false);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [log]);
  useEffect(() => () => void (stop.current = true), []);

  const say = (m: string, c?: string) => setLog((l) => [...l, { t: clock(), m, c }]);
  const put = (id: string, r: Result) => setRes((x) => ({ ...x, [id]: r }));

  // Chạy 1 video qua pipeline; forcedPrice dùng khi người duyệt đã chọn giá
  const runOne = async (v: Video, forcedPrice?: number) => {
    const codes = v.items.map((i) => i.code);
    setSel(v.id);
    put(v.id, { state: "running", step: 0 });
    say(`▶ ${v.id} · “${v.caption.slice(0, 34)}${v.caption.length > 34 ? "…" : ""}”`);
    await sleep(450);
    put(v.id, { state: "running", step: 1 });
    say(`  Tách mã: ${codes.join(", ") || "(không có)"}`);
    await sleep(450);
    const rule = forcedPrice ? {} : check(v);
    if (rule.hold) {
      put(v.id, { state: "held", step: 1, reason: rule.hold });
      say(`  ⏸ Giữ lại chờ duyệt: ${rule.hold}`, "text-cost");
      return;
    }
    if (rule.skip) {
      put(v.id, { state: "skipped", step: 1, reason: rule.skip });
      say(`  ⤼ Bỏ qua: ${rule.skip}`, "text-muted");
      return;
    }
    const prices = v.items.map((i) => (i.prices.length > 1 ? forcedPrice ?? i.prices[0] : i.prices[0]));
    const link = codes.length === 1 ? `seleen.me/products/${codes[0].toLowerCase()}` : `seleen.me/collections/${codes.join("-").toLowerCase()}`;
    say(`  Web shop: ${v.items.map((i, k) => `${i.code} ${fmt(prices[k])} · tồn ${i.stock}`).join(" | ")}`);
    say(`  Trang đích: ${link}`);
    for (let s = 2; s <= 5; s++) {
      if (stop.current) return;
      put(v.id, { state: "running", step: s, price: prices, link });
      say(
        [
          "",
          "",
          "  Tải video gốc ✓",
          "  Gắn khung giá vào video ✓",
          "  Đăng Page kèm nút Shop now ✓",
          "  Tạo ad từ bài đăng, gắn UTM ✓",
        ][s]
      );
      await sleep(s === 5 ? 700 : 520);
    }
    const adId = "238" + Math.floor(1e12 + Math.random() * 9e12);
    put(v.id, { state: "done", step: 6, price: prices, link, adId });
    say(`  ✅ Đã lên ads · ad ${adId.slice(0, 8)}…`, "text-good");
  };

  const runAll = async () => {
    if (running) return;
    setRunning(true);
    setRes({});
    setLog([]);
    say("Job hằng ngày 07:00 · bỏ qua video đã xử lý");
    for (const v of VIDEOS) {
      if (stop.current) return;
      await runOne(v);
      await sleep(250);
    }
    say("Xong.", "text-lime");
    setRunning(false);
  };

  const approve = async (v: Video, price?: number) => {
    if (running) return;
    setRunning(true);
    say(`👤 Người duyệt: ${price ? `chọn giá in ${fmt(price)}` : "cho phép chạy"} · ${v.id}`, "text-brand");
    await runOne(v, price ?? -1);
    setRunning(false);
  };
  const reject = (v: Video) => {
    put(v.id, { state: "skipped", step: 1, reason: "Người duyệt bỏ qua" });
    say(`👤 Người duyệt: bỏ qua ${v.id}`, "text-muted");
  };

  const done = Object.values(res).filter((r) => r.state === "done").length;
  const held = Object.values(res).filter((r) => r.state === "held").length;
  const skipped = Object.values(res).filter((r) => r.state === "skipped").length;
  const cur = VIDEOS.find((v) => v.id === sel)!;
  const cr = res[sel];
  const activeStep = Object.values(res).find((r) => r.state === "running")?.step ?? -1;

  return (
    <div className="space-y-4">
      {/* Thanh điều khiển + thống kê */}
      <div className="glass flex flex-wrap items-center gap-3 p-4">
        <button onClick={runAll} disabled={running} className="rounded-xl bg-lime px-5 py-2.5 text-sm font-bold text-black transition hover:brightness-110 disabled:opacity-60">
          {running ? "Đang chạy…" : Object.keys(res).length ? "↻ Chạy lại job" : "▶ Chạy job hằng ngày"}
        </button>
        <div className="flex flex-wrap gap-2 text-[13px]">
          <span className="chip"><b className="text-good">{done}</b> đã lên ads</span>
          <span className="chip"><b className="text-cost">{held}</b> chờ duyệt</span>
          <span className="chip"><b className="text-muted">{skipped}</b> bỏ qua</span>
        </div>
        <span className="ml-auto text-xs text-muted">Dữ liệu mô phỏng · kênh shop thời trang</span>
      </div>

      {/* Pipeline 6 bước */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {STEPS.map((s, i) => {
          const on = activeStep === i;
          return (
            <div key={s.t} className={`glass p-3 transition ${on ? "!border-lime/60 bg-lime/[0.08]" : ""}`}>
              <div className="flex items-center gap-2">
                <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] font-extrabold ${on ? "bg-lime text-black" : "bg-white/10"}`}>{i + 1}</span>
                <p className="text-[13px] font-bold leading-tight">{s.t}</p>
              </div>
              <p className="mt-1.5 text-[11.5px] text-muted">{s.d}</p>
            </div>
          );
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_340px]">
        {/* Danh sách video + log */}
        <div className="space-y-4">
          <div className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-1 [scrollbar-width:thin] lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0">
            {VIDEOS.map((v) => {
              const r = res[v.id];
              const badge =
                r?.state === "done" ? ["Đã lên ads", "bg-good text-black"] :
                r?.state === "held" ? ["Chờ duyệt", "bg-cost text-black"] :
                r?.state === "skipped" ? ["Bỏ qua", "bg-white/20"] :
                r?.state === "running" ? [`Bước ${r.step + 1}/6`, "bg-lime text-black"] : null;
              return (
                <button
                  key={v.id}
                  onClick={() => setSel(v.id)}
                  className={`glass w-[150px] shrink-0 overflow-hidden text-left transition lg:w-auto ${sel === v.id ? "!border-lime/60" : "hover:!border-white/25"}`}
                >
                  <div className="relative aspect-[9/12] w-full" style={{ background: `linear-gradient(160deg, hsl(${v.hue} 55% 38%), hsl(${v.hue + 40} 50% 16%))` }}>
                    <span className="absolute left-2 top-2 rounded-md bg-black/50 px-1.5 py-0.5 text-[10px] font-bold">{v.ratio}</span>
                    {badge && <span className={`absolute right-2 top-2 rounded-md px-1.5 py-0.5 text-[10px] font-bold ${badge[1]}`}>{badge[0]}</span>}
                    <span className="absolute inset-0 grid place-items-center text-3xl opacity-80">▶</span>
                  </div>
                  <p className="line-clamp-2 p-2.5 text-[12px] leading-snug text-fg/85">{v.caption}</p>
                </button>
              );
            })}
          </div>

          <div className="overflow-hidden rounded-2xl border border-line bg-black/40">
            <div className="flex items-center gap-2 border-b border-line px-4 py-2 text-[11.5px] text-muted">
              <span className="h-2 w-2 rounded-full bg-good" /> daily-job.log
            </div>
            <div ref={logRef} className="h-[210px] overflow-y-auto px-4 py-3 font-mono text-[11.5px] leading-relaxed">
              {log.length === 0 ? (
                <p className="text-muted">Bấm “Chạy job hằng ngày” để xem script xử lý từng video.</p>
              ) : (
                log.map((l, i) => (
                  <p key={i} className={l.c ?? "text-fg/80"}>
                    <span className="text-muted/70">{l.t} </span>
                    {l.m}
                  </p>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Xem trước bài đăng / trạng thái video đang chọn */}
        <div className="mx-auto w-full max-w-[280px] sm:max-w-[340px]">
          <div className="rounded-[32px] border border-white/15 bg-[#05070c] p-2">
            <div className="overflow-hidden rounded-[26px] bg-white text-[#050505]">
              <div className="flex items-center gap-2 px-3 py-2.5">
                <div className="grid h-8 w-8 place-items-center rounded-full bg-[#111] text-[11px] font-extrabold text-white">S</div>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-bold leading-tight">Seleen · Shop</p>
                  <p className="text-[11px] text-[#65676b]">{cr?.state === "done" ? "Được tài trợ" : "Bản xem trước"} · 🌐</p>
                </div>
              </div>
              <p className="line-clamp-2 px-3 pb-2 text-[12.5px] leading-snug">
                {cur.caption.replace(/\s*W[A-Z]\d{4}(\s*-\s*W[A-Z]\d{4})*/g, "").trim()}
                {cr?.price && <> · {cr.price.map((p) => fmt(p)).join(" / ")} · Mua ngay: {cr.link}</>}
              </p>
              <div className="relative aspect-[9/14] w-full" style={{ background: `linear-gradient(160deg, hsl(${cur.hue} 55% 40%), hsl(${cur.hue + 40} 50% 14%))` }}>
                <span className="absolute inset-0 grid place-items-center text-5xl text-white/70">▶</span>
                {/* Khung giá in trên video */}
                {cr && (cr.state === "done" || (cr.state === "running" && cr.step >= 3)) && cr.price && (
                  <div className="absolute bottom-[9%] right-[4%] w-[62%] rounded-[14px] bg-[rgba(251,249,246,0.84)] px-3 py-2 shadow-lg animate-[fadein_.4s_ease]">
                    {cur.items.map((it, k) => (
                      <div key={it.code} className={`flex items-center justify-between gap-2 py-1 ${k ? "border-t border-black/5" : ""}`}>
                        <div className="leading-tight">
                          <p className="text-[9px] font-medium text-[#7d7d7d]">{it.label}</p>
                          <p className="text-[11px] font-bold text-[#3c3c3c]">{it.code}</p>
                        </div>
                        <p className="text-[17px] font-extrabold tracking-tight text-[#141414]">{fmt(cr.price![k])}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className="flex items-center justify-between gap-2 bg-[#f0f2f5] px-3 py-2.5">
                <div className="min-w-0">
                  <p className="truncate text-[10.5px] uppercase text-[#65676b]">{cr?.link ?? "seleen.me"}</p>
                  <p className="truncate text-[12.5px] font-bold">{cur.items.length > 1 ? "Mua trọn set" : "Xem sản phẩm"}</p>
                </div>
                <span className="shrink-0 rounded-md bg-[#e4e6eb] px-3 py-1.5 text-[12px] font-bold">Shop now</span>
              </div>
            </div>
          </div>

          <div className="mt-3 rounded-2xl border border-line bg-white/[0.03] p-3 text-[12.5px]">
            {!cr && <p className="text-muted">Chưa xử lý. Chạy job để xem video này đi qua pipeline.</p>}
            {cr?.state === "running" && <p>Đang ở bước {cr.step + 1}: {STEPS[cr.step].t}…</p>}
            {cr?.state === "done" && (
              <div className="space-y-1">
                <p className="font-bold text-good">✅ Đã đăng Page và lên ads</p>
                <p className="text-muted">Ad: <span className="font-mono text-fg/85">{cr.adId}</span></p>
                <p className="text-muted">Đơn được đo qua UTM theo từng ad set</p>
              </div>
            )}
            {cr?.state === "skipped" && <p className="text-muted">⤼ {cr.reason}</p>}
            {cr?.state === "held" && (
              <div className="space-y-2">
                <p className="font-bold text-cost">⏸ Chờ duyệt: {cr.reason}</p>
                <div className="flex flex-wrap gap-1.5">
                  {cur.items.find((i) => i.prices.length > 1)?.prices.map((p) => (
                    <button key={p} disabled={running} onClick={() => approve(cur, p)} className="rounded-lg bg-lime px-3 py-1.5 text-[12px] font-bold text-black disabled:opacity-50">
                      In giá {fmt(p)}
                    </button>
                  ))}
                  <button disabled={running} onClick={() => reject(cur)} className="rounded-lg border border-white/15 px-3 py-1.5 text-[12px] font-bold disabled:opacity-50">
                    Bỏ qua
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <style>{`@keyframes fadein{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}`}</style>
    </div>
  );
}
