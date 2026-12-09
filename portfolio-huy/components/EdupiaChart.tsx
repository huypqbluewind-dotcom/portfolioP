"use client";

import { useState } from "react";
import { Bar, CartesianGrid, ComposedChart, Line, ReferenceArea, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { edupiaMonthly } from "@/data/portfolio";

type Mode = "money" | "roas";

const phases = [
  { from: "T05/25", to: "T06/25", label: "Thử nghiệm", note: "ROAS 0,7–1,0x khi sản phẩm mới ra mắt" },
  { from: "T07/25", to: "T04/26", label: "Ổn định", note: "Tái cấu trúc thông điệp, ROAS 2,0–2,8x" },
  { from: "T05/26", to: "T08/26", label: "Scale hè", note: "Đẩy ngân sách 2–2,5 tỷ, đỉnh 7,9 tỷ" },
];

export default function EdupiaChart() {
  const [mode, setMode] = useState<Mode>("money");
  const [active, setActive] = useState<number | null>(null);
  const d = active !== null ? edupiaMonthly[active] : null;

  return (
    <div className="glass p-4 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="label">Power BI nội bộ · T05/2025 – T09/2026</p>
          <h3 className="mt-1 text-lg font-bold">Doanh thu vs Chi phí quảng cáo</h3>
        </div>
        <div className="flex rounded-full border border-line bg-white/5 p-1 text-sm font-semibold">
          {(["money", "roas"] as Mode[]).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`rounded-full px-3.5 py-1.5 transition ${mode === m ? "bg-fg text-black" : "text-muted"}`}
            >
              {m === "money" ? "Tỷ VNĐ" : "ROAS"}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 text-center sm:gap-3">
        <Stat label={d ? `Doanh thu ${d.month}` : "Tổng doanh thu"} value={d ? `${d.revenue.toLocaleString("vi-VN")} tỷ` : "73,7 tỷ"} color="text-fg" />
        <Stat label={d ? `Chi phí ${d.month}` : "Tổng chi phí"} value={d ? `${d.cost.toLocaleString("vi-VN")} tỷ` : "30,4 tỷ"} color="text-cost" />
        <Stat label={d ? `ROAS ${d.month}` : "ROAS trung bình"} value={d ? `${d.roas.toLocaleString("vi-VN")}x` : "2,42x"} color="text-lime" />
      </div>

      <div className="mt-4 h-[260px] sm:h-[320px]">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={edupiaMonthly}
            margin={{ top: 10, right: 4, left: -22, bottom: 0 }}
            onMouseMove={(s) => setActive(typeof s?.activeTooltipIndex === "number" ? s.activeTooltipIndex : null)}
            onMouseLeave={() => setActive(null)}
          >
            <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.06)" />
            {phases.map((p, i) => (
              <ReferenceArea key={p.label} x1={p.from} x2={p.to} fill={i === 2 ? "#d4ff3f" : "#5b8cff"} fillOpacity={i === 2 ? 0.07 : 0.03} />
            ))}
            <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#8a93a8" }} tickLine={false} axisLine={false} interval="preserveStartEnd" />
            <YAxis tick={{ fontSize: 10, fill: "#8a93a8" }} tickLine={false} axisLine={false} />
            <Tooltip content={() => null} cursor={{ fill: "rgba(255,255,255,0.05)" }} />
            {mode === "money" ? (
              <>
                <Bar dataKey="revenue" fill="#5b8cff" radius={[4, 4, 0, 0]} maxBarSize={18} />
                <Bar dataKey="cost" fill="#ff7a45" radius={[4, 4, 0, 0]} maxBarSize={18} />
              </>
            ) : (
              <Line dataKey="roas" stroke="#d4ff3f" strokeWidth={2.5} dot={{ r: 3, fill: "#d4ff3f" }} activeDot={{ r: 6, fill: "#5b8cff" }} />
            )}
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
      <p className="mt-3 text-xs text-muted">Chạm vào biểu đồ để xem từng tháng. ROAS = Doanh thu / Chi phí. T09/2026 chưa trọn tháng.</p>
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
