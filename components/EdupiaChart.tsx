"use client";

import { useState } from "react";
import { Bar, CartesianGrid, ComposedChart, Legend, Line, ReferenceArea, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { edupiaMonthly } from "@/data/portfolio";

const phases = [
  { from: "T05/25", to: "T06/25", label: "Thử nghiệm", note: "ROAS 0,7–1,0x khi sản phẩm mới ra mắt" },
  { from: "T07/25", to: "T04/26", label: "Ổn định", note: "Tái cấu trúc thông điệp, ROAS 2,0–2,8x" },
  { from: "T05/26", to: "T08/26", label: "Scale hè", note: "Đẩy ngân sách lên mức cao nhất, doanh thu đỉnh gấp 7,2 lần" },
];
const order = edupiaMonthly.map((m) => m.month);
const phaseOf = (month: string) =>
  phases.find((p) => order.indexOf(month) >= order.indexOf(p.from) && order.indexOf(month) <= order.indexOf(p.to))?.label ?? "Cuối kỳ";

const vn = (n: number, d = 0) => n.toLocaleString("vi-VN", { maximumFractionDigits: d, minimumFractionDigits: d });
const rows = edupiaMonthly.map((m) => ({ month: m.month, roas: m.roas, growth: Math.round(m.revenue) / 100 }));
const momText = (month: string) => {
  const i = order.indexOf(month);
  if (i <= 0) return "–";
  const v = ((rows[i].growth - rows[i - 1].growth) / rows[i - 1].growth) * 100;
  return `${v >= 0 ? "+" : ""}${vn(v)}%`;
};
const toIdx = (v: unknown) => (v === null || v === undefined || v === "" ? null : Number(v));

export default function EdupiaChart() {
  const [active, setActive] = useState<number | null>(null);
  const d = active !== null ? rows[active] : null;

  return (
    <div className="glass p-4 sm:p-6">
      <div>
        <p className="label">Power BI nội bộ · T05/2025 – T09/2026</p>
        <h3 className="mt-1 text-lg font-bold">Tăng trưởng doanh thu & ROAS theo tháng</h3>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 text-center sm:gap-3">
        <Stat label={d ? `Tăng trưởng ${d.month}` : "Tăng trưởng đỉnh (T06/26)"} value={d ? `${vn(d.growth, 1)} lần` : "7,2 lần"} color="text-fg" />
        <Stat label={d ? "So với tháng trước" : "ROAS đỉnh (T06/26)"} value={d ? momText(d.month) : "3,91x"} color={d ? "text-brand" : "text-good"} />
        <Stat label={d ? `ROAS ${d.month}` : "ROAS trung bình"} value={d ? `${vn(d.roas, 1)}x` : "2,42x"} color="text-lime" />
      </div>

      <div className="mt-4 h-[280px] sm:h-[340px]">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={rows}
            margin={{ top: 10, right: 0, left: -18, bottom: 0 }}
            onMouseMove={(s) => setActive(toIdx(s?.activeTooltipIndex))}
            onMouseLeave={() => setActive(null)}
          >
            <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.06)" />
            {phases.map((p, i) => (
              <ReferenceArea key={p.label} yAxisId="v" x1={p.from} x2={p.to} fill={i === 2 ? "#d4ff3f" : "#5b8cff"} fillOpacity={i === 2 ? 0.07 : 0.03} />
            ))}
            <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#8a93a8" }} tickLine={false} axisLine={false} interval="preserveStartEnd" />
            <YAxis yAxisId="v" tick={{ fontSize: 10, fill: "#8a93a8" }} tickFormatter={(v) => `${v}x`} tickLine={false} axisLine={false} />
            <YAxis yAxisId="r" orientation="right" domain={[0, 5]} tick={{ fontSize: 10, fill: "#d4ff3f" }} tickFormatter={(v) => `${v}x`} tickLine={false} axisLine={false} width={34} />
            <Tooltip content={<EduTip />} cursor={{ fill: "rgba(255,255,255,0.06)" }} />
            <Legend verticalAlign="top" height={26} iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12, color: "#8a93a8" }} />
            <Bar yAxisId="v" name="Tăng trưởng doanh thu (lần so với T05/2025)" dataKey="growth" fill="#5b8cff" radius={[4, 4, 0, 0]} maxBarSize={22} />
            <Line yAxisId="r" name="ROAS" dataKey="roas" stroke="#d4ff3f" strokeWidth={2.5} dot={{ r: 3, fill: "#d4ff3f" }} activeDot={{ r: 6, fill: "#d4ff3f", stroke: "#06080d", strokeWidth: 2 }} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-3">
        {phases.map((p, i) => (
          <div key={p.label} className={`rounded-xl px-3 py-2.5 text-sm ${i === 2 ? "bg-lime/10 border border-lime/20" : "bg-white/5 border border-line"}`}>
            <span className="font-semibold">{p.label}</span>
            <span className="text-muted"> · {p.from}–{p.to}</span>
            <p className="mt-0.5 text-[13px] text-muted">{p.note}</p>
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs text-muted">Rê chuột hoặc chạm vào từng tháng để xem chi tiết. Cột: doanh thu tháng đó gấp bao nhiêu lần T05/2025. ROAS = Doanh thu / Chi phí quảng cáo. Số tuyệt đối được ẩn để bảo mật dữ liệu công ty. T09/2026 chưa trọn tháng.</p>
    </div>
  );
}

type EduRow = (typeof rows)[number];

function EduTip({ active, payload }: { active?: boolean; payload?: { payload: EduRow }[] }) {
  if (!active || !payload?.length) return null;
  const m = payload[0].payload;
  return (
    <div className="min-w-[190px] rounded-xl border border-white/10 bg-[#0d1220]/95 px-3.5 py-3 text-xs shadow-xl backdrop-blur">
      <div className="mb-2 flex items-center justify-between gap-3">
        <span className="text-sm font-bold text-fg">{m.month}</span>
        <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-muted">{phaseOf(m.month)}</span>
      </div>
      <Row dot="#5b8cff" k="Doanh thu gấp T05/2025" v={`${vn(m.growth, 1)} lần`} />
      <Row dot="#d4ff3f" k="ROAS" v={`${vn(m.roas, 1)}x`} />
      {order.indexOf(m.month) > 0 && <Row k="So với tháng trước" v={momText(m.month)} color={momText(m.month).startsWith("-") ? "#ff6b6b" : "#2ee59d"} />}
    </div>
  );
}

export function Row({ k, v, dot, color }: { k: string; v: string; dot?: string; color?: string }) {
  return (
    <div className="flex items-center justify-between gap-4 py-0.5">
      <span className="flex items-center gap-1.5 text-muted">
        {dot && <span className="h-2 w-2 rounded-full" style={{ background: dot }} />}
        {k}
      </span>
      <span className="font-bold text-fg" style={color ? { color } : undefined}>{v}</span>
    </div>
  );
}

function Stat({ label, value, color = "" }: { label: string; value: string; color?: string }) {
  return (
    <div className="rounded-xl border border-line bg-white/[0.03] px-2 py-2.5">
      <p className="truncate text-[11px] text-muted sm:text-xs">{label}</p>
      <p className={`mt-0.5 text-base font-extrabold sm:text-xl ${color}`}>{value}</p>
    </div>
  );
}
