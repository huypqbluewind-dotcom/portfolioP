"use client";

import { useEffect, useMemo, useState } from "react";
import { fmtVnd } from "./ui";

/* ───────────── Dữ liệu mô phỏng (không phải số liệu thật) ───────────── */
type Platform = "Meta" | "TikTok";
type Range = "today" | "yesterday" | "7d";
type AdSet = {
  id: string;
  name: string;
  project: string;
  platform: Platform;
  budget: number; // ngân sách / ngày
  on: boolean;
  data: Record<Range, [number, number]>; // [chi tiêu, kết quả]
};

const SEED: AdSet[] = [
  { id: "a1", name: "PH lo con học vẹt · UGC", project: "Edupia AI", platform: "Meta", budget: 3_000_000, on: true, data: { today: [2_100_000, 30], yesterday: [2_950_000, 41], "7d": [20_200_000, 276] } },
  { id: "a2", name: "Sợ giao tiếp · KOL Review", project: "Edupia AI", platform: "Meta", budget: 4_000_000, on: true, data: { today: [2_900_000, 15], yesterday: [3_920_000, 22], "7d": [26_000_000, 190] } },
  { id: "a3", name: "So sánh trung tâm · Static", project: "Edupia AI", platform: "Meta", budget: 2_000_000, on: true, data: { today: [1_400_000, 5], yesterday: [1_960_000, 9], "7d": [13_500_000, 70] } },
  { id: "a4", name: "Học thử miễn phí · Video 15s", project: "Babilala", platform: "TikTok", budget: 2_500_000, on: true, data: { today: [1_800_000, 29], yesterday: [2_410_000, 38], "7d": [16_400_000, 250] } },
  { id: "a5", name: "Điểm thi cuối kỳ · Story", project: "Babilala", platform: "TikTok", budget: 1_500_000, on: true, data: { today: [1_100_000, 10], yesterday: [1_470_000, 14], "7d": [10_000_000, 98] } },
  { id: "a6", name: "Lookalike 3% · Carousel", project: "Edupia AI", platform: "Meta", budget: 3_500_000, on: true, data: { today: [2_500_000, 35], yesterday: [3_380_000, 47], "7d": [23_000_000, 320] } },
  { id: "a7", name: "Mẹ bỉm · Tệp group", project: "Babilala", platform: "Meta", budget: 2_000_000, on: true, data: { today: [1_450_000, 0], yesterday: [1_900_000, 3], "7d": [12_800_000, 40] } },
  { id: "a8", name: "Hero SKU · GMV Max", project: "Thời trang", platform: "TikTok", budget: 1_000_000, on: true, data: { today: [700_000, 12], yesterday: [980_000, 16], "7d": [6_700_000, 118] } },
];

const RANGES: [Range, string][] = [
  ["today", "Hôm nay"],
  ["yesterday", "Hôm qua"],
  ["7d", "7 ngày"],
];

type Tab = "todo" | "manage" | "log" | "report";
type Kind = "off" | "down" | "up";
type Task = { ad: AdSet; kind: Kind; title: string; reason: string };
type Log = { id: number; time: string; text: string; before: AdSet[]; undone?: boolean };

const cpaOf = (a: AdSet, r: Range) => {
  const [s, l] = a.data[r];
  return l ? s / l : Infinity;
};
const nowHM = () => new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
const round10k = (v: number) => Math.round(v / 10_000) * 10_000;

function buildTasks(ads: AdSet[], target: number): Task[] {
  const out: Task[] = [];
  for (const a of ads) {
    if (!a.on) continue;
    const [spend, leads] = a.data.today;
    const c = cpaOf(a, "today");
    const c7 = cpaOf(a, "7d");
    if (leads === 0 && spend > target) {
      out.push({ ad: a, kind: "off", title: "TẮT · TIÊU TIỀN KHÔNG RA KẾT QUẢ", reason: `Đã tiêu ${fmtVnd(spend)} hôm nay nhưng 0 kết quả. CPA 7 ngày ${fmtVnd(c7)} cũng vượt mục tiêu.` });
    } else if (c > target * 1.5) {
      out.push({ ad: a, kind: "off", title: "TẮT · CPA QUÁ CAO", reason: `CPA hôm nay ${fmtVnd(c)}, gấp ${(c / target).toLocaleString("vi-VN", { maximumFractionDigits: 1 })} lần mục tiêu. 7 ngày: ${fmtVnd(c7)}.` });
    } else if (c > target * 1.1) {
      out.push({ ad: a, kind: "down", title: "GIẢM NGÂN SÁCH", reason: `CPA hôm nay ${fmtVnd(c)} vượt ${Math.round((c / target - 1) * 100)}% mục tiêu. Giảm để hạn chế lỗ, theo dõi thêm 1 ngày.` });
    } else if (c < target * 0.8 && spend >= a.budget * 0.65) {
      out.push({ ad: a, kind: "up", title: "TĂNG NGÂN SÁCH", reason: `CPA ${fmtVnd(c)} thấp hơn ${Math.round((1 - c / target) * 100)}% mục tiêu và đã tiêu ${Math.round((spend / a.budget) * 100)}% ngân sách. Còn dư địa scale.` });
    }
  }
  const order = { off: 0, down: 1, up: 2 };
  return out.sort((x, y) => order[x.kind] - order[y.kind]);
}

/* ───────────── Component ───────────── */
export default function AdsOptimizerDemo({ tab: tabProp, onTab }: { tab?: Tab; onTab?: (t: Tab) => void }) {
  const [ads, setAds] = useState<AdSet[]>(SEED);
  const [tabLocal, setTabLocal] = useState<Tab>("todo");
  const tab = tabProp ?? tabLocal;
  const setTab = (t: Tab) => (onTab ? onTab(t) : setTabLocal(t));
  const [range, setRange] = useState<Range>("today");
  const [platform, setPlatform] = useState<"all" | Platform>("all");
  const [target, setTarget] = useState(100_000);
  const [snoozed, setSnoozed] = useState<string[]>([]);
  const [log, setLog] = useState<Log[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const [time, setTime] = useState("09:41");

  useEffect(() => setTime(nowHM()), []);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const visible = ads.filter((a) => platform === "all" || a.platform === platform);
  const tasks = useMemo(() => buildTasks(visible, target).filter((t) => !snoozed.includes(t.ad.id)), [visible, target, snoozed]);

  // Ghi thay đổi + nhật ký để hoàn tác
  const commit = (next: AdSet[], text: string) => {
    setLog((l) => [{ id: Date.now() + Math.random(), time: nowHM(), text, before: ads }, ...l]);
    setAds(next);
    setToast(text);
  };
  const patch = (ids: string[], fn: (a: AdSet) => AdSet) => ads.map((a) => (ids.includes(a.id) ? fn(a) : a));

  const runTask = (t: Task, kind: Kind = t.kind) => {
    const a = t.ad;
    if (kind === "off") return commit(patch([a.id], (x) => ({ ...x, on: false })), `Tắt "${a.name}"`);
    const nb = round10k(a.budget * (kind === "down" ? 0.7 : 1.2));
    commit(patch([a.id], (x) => ({ ...x, budget: nb })), `${kind === "down" ? "Giảm" : "Tăng"} NS "${a.name}": ${fmtVnd(a.budget)} → ${fmtVnd(nb)}`);
  };
  const runAll = () => {
    let next = ads;
    for (const t of tasks) {
      next = next.map((x) =>
        x.id !== t.ad.id ? x : t.kind === "off" ? { ...x, on: false } : { ...x, budget: round10k(x.budget * (t.kind === "down" ? 0.7 : 1.2)) }
      );
    }
    commit(next, `Áp dụng ${tasks.length} đề xuất cùng lúc`);
  };
  const setBudget = (a: AdSet, v: number) => {
    if (!v || v < 100_000) return setToast("Ngân sách tối thiểu 100.000đ");
    commit(patch([a.id], (x) => ({ ...x, budget: round10k(v) })), `Đặt NS "${a.name}": ${fmtVnd(a.budget)} → ${fmtVnd(round10k(v))}`);
  };
  const undo = (l: Log) => {
    setAds(l.before);
    setLog((xs) => xs.map((x) => (x.id === l.id ? { ...x, undone: true } : x)));
    setToast("Đã hoàn tác");
  };
  const reset = () => {
    setAds(SEED);
    setLog([]);
    setSnoozed([]);
    setToast("Đã khôi phục dữ liệu mẫu");
  };

  // Tổng quan theo bộ lọc
  const tot = useMemo(() => {
    const on = visible.filter((a) => a.on);
    const s = on.reduce((n, a) => n + a.data[range][0], 0);
    const l = on.reduce((n, a) => n + a.data[range][1], 0);
    return { spend: s, leads: l, cpa: l ? s / l : 0, budget: on.reduce((n, a) => n + a.budget, 0), live: on.length };
  }, [visible, range]);

  return (
    <div className="relative mx-auto w-full max-w-[420px]">
      {/* Khung điện thoại */}
      <div className="rounded-[38px] border border-white/15 bg-[#05070c] p-2 shadow-[0_40px_120px_-30px_rgba(91,140,255,0.55)]">
        <div className="relative flex h-[680px] flex-col overflow-hidden rounded-[30px] bg-[#0a0e18]">
          {/* Header */}
          <div className="border-b border-white/[0.07] px-4 pb-3 pt-4">
            <div className="flex items-center gap-2.5">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[#4f7cff] to-[#7b5cff] text-[11px] font-extrabold text-white">ADS</div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold leading-tight">Ads Optimizer</p>
                <p className="text-[11px] text-muted">Cập nhật {time} · 2 tài khoản · dữ liệu mô phỏng</p>
              </div>
              <button onClick={reset} className="rounded-full border border-white/15 px-2.5 py-1 text-[11px] text-white/70 hover:bg-white/10">
                Làm lại
              </button>
            </div>
            <div className="mt-3 flex gap-1 rounded-xl bg-white/[0.04] p-1 text-[12px] font-semibold">
              {(["all", "Meta", "TikTok"] as const).map((p) => (
                <button key={p} onClick={() => setPlatform(p)} className={`flex-1 rounded-lg py-1.5 transition ${platform === p ? "bg-[#3b6cff] text-white" : "text-muted"}`}>
                  {p === "all" ? "Tất cả" : p}
                </button>
              ))}
            </div>
          </div>

          {/* Nội dung */}
          <div className="flex-1 overflow-y-auto px-3 py-3 [scrollbar-width:thin]">
            {tab === "todo" && (
              <TodoView tasks={tasks} target={target} setTarget={setTarget} runTask={runTask} runAll={runAll} setBudget={setBudget}
                snooze={(id) => { setSnoozed((s) => [...s, id]); setToast("Đã hoãn sang ngày mai"); }} />
            )}
            {tab === "manage" && <ManageView ads={visible} range={range} setRange={setRange} target={target} commit={commit} patch={patch} setBudget={setBudget} tot={tot} />}
            {tab === "log" && <LogView log={log} undo={undo} />}
            {tab === "report" && <ReportView ads={visible} range={range} setRange={setRange} />}
          </div>

          {/* Toast */}
          {toast && (
            <div className="pointer-events-none absolute inset-x-4 bottom-[76px] z-10 rounded-xl border border-white/10 bg-[#141b2d]/95 px-3.5 py-2.5 text-[12px] font-semibold shadow-xl backdrop-blur animate-[fadein_.25s_ease]">
              ✓ {toast}
            </div>
          )}

          {/* Thanh điều hướng dưới */}
          <nav className="grid grid-cols-4 border-t border-white/[0.07] bg-[#0a0e18] px-1 pb-2 pt-1.5">
            {([
              ["todo", "Việc cần làm", tasks.length],
              ["manage", "Quản lý QC", 0],
              ["log", "Nhật ký", log.filter((l) => !l.undone).length],
              ["report", "Báo cáo", 0],
            ] as [Tab, string, number][]).map(([k, label, badge]) => (
              <button key={k} onClick={() => setTab(k)} className={`relative flex flex-col items-center gap-0.5 rounded-xl py-1.5 text-[10.5px] font-semibold transition ${tab === k ? "text-white" : "text-muted"}`}>
                <span className={tab === k ? "text-[#6f94ff]" : ""}><Icon k={k} /></span>
                {label}
                {badge > 0 && (
                  <span className={`absolute right-3 top-0 min-w-[18px] rounded-full px-1 text-[10px] font-bold leading-[18px] ${k === "todo" ? "bg-bad text-white" : "bg-white/15 text-white"}`}>{badge}</span>
                )}
              </button>
            ))}
          </nav>
        </div>
      </div>
      <style>{`@keyframes fadein{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}`}</style>
    </div>
  );
}

function Icon({ k }: { k: Tab }) {
  const p = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (k === "todo") return (<svg {...p}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.5" fill="currentColor" /></svg>);
  if (k === "manage") return (<svg {...p}><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 10h18M9 10v10" /></svg>);
  if (k === "log") return (<svg {...p}><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" /></svg>);
  return (<svg {...p}><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></svg>);
}

/* ───────────── Màn hình: Việc cần làm ───────────── */
function TodoView({ tasks, target, setTarget, runTask, runAll, setBudget, snooze }: {
  tasks: Task[]; target: number; setTarget: (n: number) => void; runTask: (t: Task, k?: Kind) => void; runAll: () => void;
  setBudget: (a: AdSet, v: number) => void; snooze: (id: string) => void;
}) {
  return (
    <div className="space-y-2.5">
      <div className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-3">
        <div className="flex justify-between text-[12px]">
          <span className="text-muted">CPA mục tiêu</span>
          <span className="font-bold">{fmtVnd(target)}</span>
        </div>
        <input type="range" min={60_000} max={180_000} step={5_000} value={target} onChange={(e) => setTarget(+e.target.value)} className="mt-2 w-full" aria-label="CPA mục tiêu" />
        <p className="mt-1 text-[11px] text-muted">Kéo để đổi ngưỡng: danh sách việc cần làm tự cập nhật.</p>
      </div>

      {tasks.length > 1 && (
        <button onClick={runAll} className="w-full rounded-xl bg-lime py-2.5 text-[13px] font-bold text-black transition hover:brightness-110">
          Áp dụng tất cả {tasks.length} đề xuất
        </button>
      )}

      {tasks.length === 0 && (
        <div className="grid place-items-center rounded-2xl border border-dashed border-white/10 px-4 py-10 text-center">
          <p className="text-2xl">✓</p>
          <p className="mt-2 text-sm font-semibold">Không còn việc cần làm</p>
          <p className="mt-1 text-[12px] text-muted">Mọi nhóm quảng cáo đang trong ngưỡng. Xem lại ở tab Nhật ký.</p>
        </div>
      )}

      {tasks.map((t) => (
        <TaskCard key={t.ad.id} t={t} runTask={runTask} setBudget={setBudget} snooze={snooze} />
      ))}
    </div>
  );
}

function TaskCard({ t, runTask, setBudget, snooze }: { t: Task; runTask: (t: Task, k?: Kind) => void; setBudget: (a: AdSet, v: number) => void; snooze: (id: string) => void }) {
  const [val, setVal] = useState("");
  const tone =
    t.kind === "off" ? "border-bad/40 bg-bad/[0.08]" : t.kind === "down" ? "border-cost/40 bg-cost/[0.08]" : "border-good/40 bg-good/[0.07]";
  const head = t.kind === "off" ? "text-bad" : t.kind === "down" ? "text-cost" : "text-good";
  const [spend, leads] = t.ad.data.today;
  return (
    <div className={`rounded-2xl border p-3 ${tone}`}>
      <div className="flex items-center justify-between gap-2">
        <p className={`text-[10.5px] font-extrabold tracking-wide ${head}`}>{t.title}</p>
        <span className="rounded-md bg-white/10 px-1.5 py-0.5 text-[10px] font-bold">{t.ad.platform}</span>
      </div>
      <p className="mt-1.5 text-[13.5px] font-bold leading-snug">{t.ad.name}</p>
      <p className="text-[11px] text-muted">{t.ad.project} · NS {fmtVnd(t.ad.budget)}/ngày · {fmtVnd(spend)} · {leads} KQ</p>
      <p className="mt-2 rounded-lg bg-black/25 px-2.5 py-2 text-[12px] leading-relaxed text-white/85">💡 {t.reason}</p>

      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {t.kind === "off" && (
          <>
            <Btn c="bg-bad text-white" onClick={() => runTask(t)}>Tắt nhóm</Btn>
            <Btn c="border border-white/15" onClick={() => runTask(t, "down")}>Giảm 30% → {fmtVnd(round10k(t.ad.budget * 0.7))}</Btn>
          </>
        )}
        {t.kind === "down" && <Btn c="bg-cost text-black" onClick={() => runTask(t)}>Giảm 30% → {fmtVnd(round10k(t.ad.budget * 0.7))}</Btn>}
        {t.kind === "up" && <Btn c="bg-good text-black" onClick={() => runTask(t)}>Tăng 20% → {fmtVnd(round10k(t.ad.budget * 1.2))}</Btn>}
        <Btn c="border border-white/15 text-muted" onClick={() => snooze(t.ad.id)}>Để sau</Btn>
      </div>
      {t.kind !== "off" && (
        <form
          className="mt-2 flex gap-1.5"
          onSubmit={(e) => {
            e.preventDefault();
            setBudget(t.ad, Number(val.replace(/\D/g, "")));
            setVal("");
          }}
        >
          <input
            inputMode="numeric"
            value={val}
            onChange={(e) => setVal(e.target.value)}
            placeholder="Ngân sách khác, vd 2500000"
            className="min-w-0 flex-1 rounded-lg border border-white/10 bg-black/30 px-2.5 py-1.5 text-[16px] outline-none placeholder:text-[12px] placeholder:text-muted focus:border-[#5b8cff] sm:text-[12px]"
          />
          <button className="rounded-lg bg-white/10 px-3 text-[12px] font-bold hover:bg-white/15">Áp dụng</button>
        </form>
      )}
    </div>
  );
}

function Btn({ c, onClick, children }: { c: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick} className={`rounded-lg px-3 py-1.5 text-[12px] font-bold transition hover:brightness-110 ${c}`}>
      {children}
    </button>
  );
}

function RangeTabs({ range, setRange }: { range: Range; setRange: (r: Range) => void }) {
  return (
    <div className="flex gap-1">
      {RANGES.map(([k, l]) => (
        <button key={k} onClick={() => setRange(k)} className={`rounded-lg px-2.5 py-1 text-[11.5px] font-semibold transition ${range === k ? "bg-white/12 bg-white/10 text-white" : "text-muted"}`}>
          {l}
        </button>
      ))}
    </div>
  );
}

/* ───────────── Màn hình: Quản lý QC ───────────── */
function ManageView({ ads, range, setRange, target, commit, patch, setBudget, tot }: {
  ads: AdSet[]; range: Range; setRange: (r: Range) => void; target: number;
  commit: (next: AdSet[], text: string) => void; patch: (ids: string[], fn: (a: AdSet) => AdSet) => AdSet[];
  setBudget: (a: AdSet, v: number) => void; tot: { spend: number; leads: number; cpa: number; live: number };
}) {
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<"cpa-desc" | "cpa-asc" | "spend">("cpa-desc");
  const [sel, setSel] = useState<string[]>([]);
  const [edit, setEdit] = useState<string | null>(null);
  const [val, setVal] = useState("");

  const list = ads
    .filter((a) => a.name.toLowerCase().includes(q.toLowerCase()) || a.project.toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => (sort === "spend" ? b.data[range][0] - a.data[range][0] : sort === "cpa-asc" ? cpaOf(a, range) - cpaOf(b, range) : cpaOf(b, range) - cpaOf(a, range)));

  const toggleSel = (id: string) => setSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const bulk = (on: boolean) => {
    commit(patch(sel, (a) => ({ ...a, on })), `${on ? "Bật" : "Tắt"} ${sel.length} nhóm quảng cáo`);
    setSel([]);
  };

  return (
    <div className="space-y-2.5">
      <div className="grid grid-cols-3 gap-1.5">
        {[
          ["Chi tiêu", fmtVnd(tot.spend), ""],
          ["Kết quả", tot.leads.toLocaleString("vi-VN"), ""],
          ["CPA TB", fmtVnd(tot.cpa), tot.cpa > target ? "text-cost" : "text-good"],
        ].map(([k, v, c]) => (
          <div key={k} className="rounded-xl border border-white/[0.07] bg-white/[0.03] px-2.5 py-2">
            <p className="text-[10.5px] text-muted">{k}</p>
            <p className={`text-[14px] font-extrabold ${c}`}>{v}</p>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between">
        <RangeTabs range={range} setRange={setRange} />
        <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} className="rounded-lg border border-white/10 bg-[#0f1424] px-1.5 py-1 text-[11px] text-muted">
          <option value="cpa-desc">CPA cao trước</option>
          <option value="cpa-asc">CPA thấp trước</option>
          <option value="spend">Chi tiêu</option>
        </select>
      </div>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="🔍 Tìm theo tên nhóm hoặc dự án…" className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-[16px] outline-none placeholder:text-[12px] placeholder:text-muted focus:border-[#5b8cff] sm:text-[12px]" />

      {sel.length > 0 && (
        <div className="sticky top-0 z-10 flex items-center gap-1.5 rounded-xl border border-[#5b8cff]/40 bg-[#14203d] p-2 text-[12px]">
          <span className="flex-1 font-semibold">Đã chọn {sel.length}</span>
          <Btn c="bg-good text-black" onClick={() => bulk(true)}>Bật</Btn>
          <Btn c="bg-bad text-white" onClick={() => bulk(false)}>Tắt</Btn>
          <Btn c="border border-white/15" onClick={() => setSel([])}>Huỷ</Btn>
        </div>
      )}

      <ul className="space-y-1.5">
        {list.map((a) => {
          const [s, l] = a.data[range];
          const c = cpaOf(a, range);
          return (
            <li key={a.id} className={`rounded-xl border border-white/[0.07] bg-white/[0.025] p-2.5 transition ${a.on ? "" : "opacity-50"}`}>
              <div className="flex items-center gap-2.5">
                <input type="checkbox" checked={sel.includes(a.id)} onChange={() => toggleSel(a.id)} className="h-4 w-4 shrink-0 accent-[#5b8cff]" aria-label={`Chọn ${a.name}`} />
                <button onClick={() => { setEdit(edit === a.id ? null : a.id); setVal(""); }} className="min-w-0 flex-1 text-left">
                  <p className="truncate text-[13px] font-semibold">{a.name}</p>
                  <p className="text-[11px] text-muted">
                    {a.platform} · NS {fmtVnd(a.budget)} · {fmtVnd(s)} · {l} KQ · CPA{" "}
                    <span className={c > target ? "text-cost" : "text-good"}>{c === Infinity ? "–" : fmtVnd(c)}</span>
                  </p>
                </button>
                <button
                  role="switch"
                  aria-checked={a.on}
                  aria-label={`${a.on ? "Tắt" : "Bật"} ${a.name}`}
                  onClick={() => commit(patch([a.id], (x) => ({ ...x, on: !x.on })), `${a.on ? "Tắt" : "Bật"} "${a.name}"`)}
                  className={`relative h-6 w-10 shrink-0 rounded-full transition ${a.on ? "bg-[#3b6cff]" : "bg-white/15"}`}
                >
                  <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${a.on ? "left-[18px]" : "left-0.5"}`} />
                </button>
              </div>
              {edit === a.id && (
                <form
                  className="mt-2 flex gap-1.5 border-t border-white/[0.06] pt-2"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setBudget(a, Number(val.replace(/\D/g, "")));
                    setEdit(null);
                  }}
                >
                  <input inputMode="numeric" autoFocus value={val} onChange={(e) => setVal(e.target.value)} placeholder={`NS mới (hiện ${a.budget.toLocaleString("vi-VN")})`}
                    className="min-w-0 flex-1 rounded-lg border border-white/10 bg-black/30 px-2.5 py-1.5 text-[16px] outline-none placeholder:text-[12px] placeholder:text-muted focus:border-[#5b8cff] sm:text-[12px]" />
                  <button className="rounded-lg bg-[#3b6cff] px-3 text-[12px] font-bold">Lưu</button>
                </form>
              )}
            </li>
          );
        })}
        {list.length === 0 && <p className="py-6 text-center text-[12px] text-muted">Không có nhóm nào khớp “{q}”.</p>}
      </ul>
      <p className="text-[11px] text-muted">Chạm vào tên nhóm để sửa ngân sách. Chọn nhiều nhóm để bật/tắt hàng loạt.</p>
    </div>
  );
}

/* ───────────── Màn hình: Nhật ký ───────────── */
function LogView({ log, undo }: { log: Log[]; undo: (l: Log) => void }) {
  if (!log.length)
    return (
      <div className="grid place-items-center rounded-2xl border border-dashed border-white/10 px-4 py-12 text-center">
        <p className="text-2xl">☰</p>
        <p className="mt-2 text-sm font-semibold">Chưa có thao tác nào</p>
        <p className="mt-1 text-[12px] text-muted">Mọi lệnh bật/tắt, đổi ngân sách đều được ghi lại ở đây và hoàn tác được.</p>
      </div>
    );
  return (
    <ul className="space-y-1.5">
      {log.map((l) => (
        <li key={l.id} className="flex items-start gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.025] p-2.5">
          <span className="mt-0.5 shrink-0 rounded-md bg-white/10 px-1.5 py-0.5 text-[10px] font-bold">{l.time}</span>
          <p className={`min-w-0 flex-1 text-[12.5px] leading-snug ${l.undone ? "text-muted line-through" : ""}`}>{l.text}</p>
          {!l.undone && (
            <button onClick={() => undo(l)} className="shrink-0 text-[12px] font-bold text-lime hover:underline">
              Hoàn tác
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}

/* ───────────── Màn hình: Báo cáo doanh thu ───────────── */
function ReportView({ ads, range, setRange }: { ads: AdSet[]; range: Range; setRange: (r: Range) => void }) {
  const [close, setClose] = useState(26); // % chốt
  const [aov, setAov] = useState(1_200_000); // giá trị đơn TB

  const rows = ads
    .filter((a) => a.on)
    .map((a) => {
      const [s, l] = a.data[range];
      const rev = l * (close / 100) * aov;
      return { a, s, rev, roas: s ? rev / s : 0 };
    })
    .sort((x, y) => y.roas - x.roas);
  const spend = rows.reduce((n, r) => n + r.s, 0);
  const rev = rows.reduce((n, r) => n + r.rev, 0);
  const roas = spend ? rev / spend : 0;
  const max = Math.max(...rows.map((r) => Math.max(r.s, r.rev)), 1);

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <RangeTabs range={range} setRange={setRange} />
        <span className="text-[10.5px] text-muted">Đối soát Power BI</span>
      </div>
      <div className="grid grid-cols-3 gap-1.5">
        {[
          ["Doanh thu", fmtVnd(rev), "text-lime"],
          ["Chi phí", fmtVnd(spend), "text-cost"],
          ["ROAS", roas.toLocaleString("vi-VN", { maximumFractionDigits: 2 }) + "x", roas >= 2 ? "text-good" : "text-bad"],
        ].map(([k, v, c]) => (
          <div key={k} className="rounded-xl border border-white/[0.07] bg-white/[0.03] px-2.5 py-2">
            <p className="text-[10.5px] text-muted">{k}</p>
            <p className={`text-[14px] font-extrabold ${c}`}>{v}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-3">
        <label className="text-[11px] text-muted">
          Tỷ lệ chốt <b className="text-white">{close}%</b>
          <input type="range" min={10} max={40} value={close} onChange={(e) => setClose(+e.target.value)} className="mt-1 w-full" />
        </label>
        <label className="text-[11px] text-muted">
          Giá trị đơn TB <b className="text-white">{fmtVnd(aov)}</b>
          <input type="range" min={500_000} max={3_000_000} step={100_000} value={aov} onChange={(e) => setAov(+e.target.value)} className="mt-1 w-full" />
        </label>
      </div>

      <div className="space-y-2">
        <div className="flex gap-3 text-[10.5px] text-muted">
          <span className="flex items-center gap-1"><i className="h-2 w-2 rounded-sm bg-lime" />Doanh thu</span>
          <span className="flex items-center gap-1"><i className="h-2 w-2 rounded-sm bg-cost" />Chi phí</span>
        </div>
        {rows.map((r) => (
          <div key={r.a.id}>
            <div className="flex justify-between gap-2 text-[11.5px]">
              <span className="truncate font-semibold">{r.a.name}</span>
              <span className={`shrink-0 font-bold ${r.roas >= 2 ? "text-good" : r.roas >= 1 ? "text-cost" : "text-bad"}`}>
                {r.roas.toLocaleString("vi-VN", { maximumFractionDigits: 1 })}x
              </span>
            </div>
            <div className="mt-1 space-y-0.5">
              <div className="h-1.5 rounded-full bg-lime/90 transition-all" style={{ width: `${(r.rev / max) * 100}%` }} />
              <div className="h-1.5 rounded-full bg-cost/90 transition-all" style={{ width: `${(r.s / max) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>
      <p className="text-[11px] text-muted">Doanh thu = Kết quả × Tỷ lệ chốt × Giá trị đơn. Kéo 2 thanh trên để xem ROAS thay đổi theo chất lượng lead.</p>
    </div>
  );
}
