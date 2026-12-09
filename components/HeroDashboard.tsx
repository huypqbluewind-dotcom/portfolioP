"use client";

import { useEffect, useState } from "react";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis } from "recharts";
import { edupiaMonthly } from "@/data/portfolio";

// Các dòng "thông báo" lấy từ kết quả thật trong portfolio
const feed = [
  { tag: "Edupia", text: "Doanh thu T06/2026 gấp 7,2 lần T05/2025 · ROAS 3,91x", tone: "lime" },
  { tag: "TikTok Shop", text: "GMV/tháng tăng ~18 lần sau khi tiếp nhận · ROI 50,7x", tone: "good" },
  { tag: "AI Chatbot", text: "Tỷ lệ thu SĐT tăng từ 25–30% lên 70%", tone: "brand" },
  { tag: "Global", text: "~90.400 USD/tháng · ROAS 2,26x có lãi ròng", tone: "good" },
  { tag: "Sales", text: "Tỷ lệ chốt tăng từ 18% lên 26%", tone: "lime" },
];

export default function HeroDashboard() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % feed.length), 2800);
    return () => clearInterval(t);
  }, []);
  const f = feed[i];
  const color = f.tone === "lime" ? "text-lime" : f.tone === "good" ? "text-good" : "text-brand";

  return (
    <div className="glass overflow-hidden p-0 shadow-[0_30px_120px_-30px_rgba(91,140,255,0.45)]">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-2 text-xs font-semibold text-muted">growth-dashboard</span>
        </div>
        <span className="chip !py-1 text-[11px] text-good">
          <span className="live-dot h-1.5 w-1.5 rounded-full bg-good" />
          Đối soát Power BI
        </span>
      </div>

      <div className="grid grid-cols-3 divide-x divide-line border-b border-line">
        {[
          ["Tăng trưởng", "7,2 lần", "text-fg"],
          ["ROAS TB", "2,42x", "text-lime"],
          ["ROAS đỉnh", "3,91x", "text-good"],
        ].map(([k, v, c]) => (
          <div key={k} className="px-4 py-3.5 sm:px-5">
            <p className="label">{k}</p>
            <p className={`mt-0.5 text-lg font-extrabold sm:text-2xl ${c}`}>{v}</p>
          </div>
        ))}
      </div>

      <div className="h-[170px] px-1 pt-3 sm:h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={edupiaMonthly} margin={{ top: 8, right: 12, left: 12, bottom: 0 }}>
            <defs>
              <linearGradient id="hg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#5b8cff" stopOpacity={0.55} />
                <stop offset="100%" stopColor="#5b8cff" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="hs" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#5b8cff" />
                <stop offset="100%" stopColor="#d4ff3f" />
              </linearGradient>
            </defs>
            <XAxis dataKey="month" hide />
            <Tooltip
              cursor={{ stroke: "rgba(255,255,255,0.2)" }}
              contentStyle={{ background: "#0d1220", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, fontSize: 12 }}
              labelStyle={{ color: "#8a93a8" }}
              formatter={(v) => [`${(Number(v) / 100).toLocaleString("vi-VN", { maximumFractionDigits: 1 })} lần`, "Doanh thu gấp T05/2025"]}
            />
            <Area type="monotone" dataKey="revenue" stroke="url(#hs)" strokeWidth={3} fill="url(#hg)" animationDuration={1800} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <p className="px-5 pb-1 text-[11px] text-muted">Tăng trưởng doanh thu Edupia so với T05/2025 · T05/2025 – T09/2026</p>

      <div className="m-3 mt-3 flex items-center gap-3 rounded-2xl border border-line bg-black/30 px-4 py-3">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-brand/20 text-sm">⚡</span>
        <div key={i} className="min-w-0 animate-[fadein_.5s_ease]">
          <p className={`text-[11px] font-bold uppercase tracking-wider ${color}`}>{f.tag}</p>
          <p className="truncate text-sm font-semibold">{f.text}</p>
        </div>
      </div>
      <style>{`@keyframes fadein{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}`}</style>
    </div>
  );
}
