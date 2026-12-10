"use client";

import { useState } from "react";
import { aiTools, caseTabs, kolCampaigns, tiktokMonthly, tiktokStats, type CaseKey } from "@/data/portfolio";
import { Bar, CartesianGrid, Cell, ComposedChart, Legend, Line, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import EdupiaChart, { Row } from "./EdupiaChart";


export default function CaseStudies() {
  const [tab, setTab] = useState<CaseKey>("edupia");

  return (
    <div>
      <div className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none]">
        {caseTabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition ${
              tab === t.key ? "border-fg bg-fg text-black" : "border-line bg-white/5 text-muted hover:text-fg"
            }`}
          >
            {t.label}
            <span className={`ml-1.5 text-[11px] font-medium ${tab === t.key ? "text-black/50" : "text-muted/70"}`}>{t.industry}</span>
          </button>
        ))}
      </div>

      {tab === "edupia" && <Edupia />}
      {tab === "kol" && <Kol />}
      {tab === "tiktok" && <TikTok />}
      {tab === "seleen" && <Seleen />}
      {tab === "global" && <Global />}
      {tab === "ai" && <Ai />}
    </div>
  );
}

function Pss({ problem, solution, result }: { problem: string; solution: string[]; result: string[] }) {
  return (
    <div className="grid gap-3 lg:grid-cols-3">
      <div className="glass p-6">
        <p className="label">Bài toán</p>
        <p className="mt-2 text-[15px] leading-relaxed">{problem}</p>
      </div>
      <div className="glass p-6">
        <p className="label">Giải pháp</p>
        <ul className="mt-2 space-y-2 text-[15px] leading-relaxed text-fg/85">
          {solution.map((s) => (
            <li key={s} className="flex gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
              <span>{s}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="glass !border-lime/30 bg-gradient-to-br from-lime/15 to-brand/10 p-6">
        <p className="label !text-lime">Kết quả</p>
        <ul className="mt-2 space-y-2.5">
          {result.map((r) => (
            <li key={r} className="text-[15px] font-semibold leading-snug">
              {r}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Edupia() {
  return (
    <div className="space-y-4">
      <EdupiaChart />
      <Pss
        problem="Sản phẩm mới Edupia AI (Educa Corporation) giai đoạn đầu T05–T06/2025 có ROAS chỉ 0,7–1,0x do thị trường chưa quen định vị, CPA cao."
        solution={[
          "Chuyển thông điệp từ tính năng sang nỗi lo của phụ huynh: con học vẹt, sợ giao tiếp tiếng Anh. Test 30–40 creative/tháng cùng Content & Design.",
          "Đồng bộ Ads – Landing Page – CRM qua Meta CAPI + UTM về Power BI để loại nhóm quảng cáo ra nhiều đơn rác.",
          "Từ nền ROAS 2,1–2,8x cuối 2025, đẩy ngân sách lên 2–2,5 tỷ/tháng mùa hè 2026.",
        ]}
        result={["Doanh thu gấp 7,2 lần sau 13 tháng (T05/25 → T06/26)", "ROAS TB 2,42x / 17 tháng, đỉnh 3,91x (T06/2026)", "Qualified Lead lên 60%", "Tỷ lệ chốt 18% → 26%", "Trung bình 120% mục tiêu doanh thu/tháng"]}
      />
    </div>
  );
}

function Kol() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="space-y-4">
      <div className="grid gap-3 lg:grid-cols-[1.4fr_1fr]">
        <div className="glass p-6">
          <p className="label">Chiến lược</p>
          <p className="mt-2 text-[15px] leading-relaxed text-fg/85">
            Không dùng KOL chỉ để phủ thương hiệu khó đo lường. Mọi nội dung hợp tác được thiết kế theo cấu trúc <b className="text-fg">Direct-Response</b> và
            chạy qua <b className="text-fg">Partnership Ads</b> trên Meta, để đo được CPA, ROAS như một creative bình thường.
          </p>
        </div>
        <div className="glass flex items-center gap-5 !border-brand/40 bg-gradient-to-br from-brand/35 to-brand/5 p-6">
          <div>
            <p className="text-3xl font-extrabold sm:text-4xl">6 tr · 36 tr</p>
            <p className="mt-1 text-sm text-fg/70">lượt tiếp cận · lượt xem tự nhiên & trả phí</p>
            <p className="mt-2 text-sm font-semibold text-lime">Babilala – Uniclass · ROAS 2,0–2,5x · -20% CPA · 6 triệu reach, 36 triệu view KOL</p>
          </div>
        </div>
      </div>

      <div className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:thin] lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0">
        {kolCampaigns.map((k, i) => (
          <figure key={k.name} className="glass group w-[72%] shrink-0 snap-start overflow-hidden sm:w-[42%] lg:w-auto">
            <button onClick={() => setOpen(i)} className="relative block aspect-[3/4] w-full overflow-hidden bg-white" aria-label={`Xem lớn bài ${k.name}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={k.img} alt={`Bài quảng cáo ${k.name}`} className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.04]" />
              <span className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/80 to-transparent" />
              <span className="absolute bottom-2.5 left-3 right-3 flex gap-1.5">
                {k.stats.map(([v, l]) => (
                  <span key={l} className="rounded-lg bg-black/60 px-2 py-1 text-[11px] font-bold text-white backdrop-blur">
                    <span className="text-lime">{v}</span> {l}
                  </span>
                ))}
              </span>
            </button>
            <figcaption className="p-4">
              <p className="text-[15px] font-bold leading-snug">{k.name}</p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{k.angle}</p>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="text-xs text-muted">Bấm vào ảnh để xem lớn. Ảnh chụp bài quảng cáo thực tế trên Facebook.</p>

      {open !== null && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/85 p-4 backdrop-blur" onClick={() => setOpen(null)}>
          <div className="relative max-h-full w-full max-w-md" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={kolCampaigns[open].img} alt={kolCampaigns[open].name} className="max-h-[80vh] w-full rounded-2xl object-contain" />
            <div className="mt-3 flex items-center justify-between gap-2">
              <button onClick={() => setOpen((open + kolCampaigns.length - 1) % kolCampaigns.length)} className="rounded-full border border-white/20 px-4 py-2 text-sm font-bold">← Trước</button>
              <p className="truncate text-sm font-semibold">{kolCampaigns[open].name}</p>
              <button onClick={() => setOpen((open + 1) % kolCampaigns.length)} className="rounded-full border border-white/20 px-4 py-2 text-sm font-bold">Sau →</button>
            </div>
            <button onClick={() => setOpen(null)} className="absolute -top-3 -right-3 grid h-9 w-9 place-items-center rounded-full bg-fg font-bold text-black" aria-label="Đóng">✕</button>
          </div>
        </div>
      )}
    </div>
  );
}

function TikTok() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
        {tiktokStats.map((s) => (
          <div key={s.label} className="glass p-4">
            <p className="text-xs text-muted">{s.label}</p>
            <p className="mt-1 text-lg font-extrabold">{s.value}</p>
            <p className={`text-xs font-semibold ${s.good ? "text-good" : "text-bad"}`}>{s.delta}</p>
          </div>
        ))}
      </div>
      <TiktokChart />
      <Pss
        problem="Thương hiệu thời trang Seleen.me: trước T11/2025 shop gần như chưa có đơn. Cần tăng sản lượng nhưng giữ chặt chi phí trên mỗi đơn (CPO)."
        solution={[
          "Tối ưu thuật toán phân phối tự động GMV Max trên TikTok Seller Center.",
          "Chọn lọc nhóm Hero SKU có tỷ lệ chuyển đổi cao và biên lợi nhuận tốt.",
          "Duy trì nhịp ra đơn đều qua hệ thống video ngắn.",
        ]}
        result={["GMV trung bình/tháng 2026 gấp ~18 lần", "Tháng cao nhất gấp ~25 lần (T10/2026)", "Số đơn/tháng tăng ~18 lần", "ROI 50,7x · CPO 7.211đ"]}
      />
    </div>
  );
}

function Seleen() {
  const flow = ["Video TikTok mới", "Tách mã SP", "Giá & tồn kho web shop", "Gắn khung giá", "Đăng Facebook Page", "Ad từ bài đăng + UTM"];
  return (
    <div className="space-y-4">
      <div className="glass p-5">
        <p className="label">Quy trình tự động mỗi ngày</p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {flow.map((f, i) => (
            <span key={f} className="flex items-center gap-2">
              <span className="chip !py-1.5 text-[12.5px]">
                <b className="text-lime">{i + 1}</b> {f}
              </span>
              {i < flow.length - 1 && <span className="text-muted">→</span>}
            </span>
          ))}
        </div>
      </div>
      <Pss
        problem="Seleen.me ra video TikTok mỗi ngày, nhưng việc đưa video tốt sang Facebook để test sản phẩm bằng Meta Ads làm tay rất chậm: tra giá, gắn khung giá, đăng bài, tạo ad, gắn UTM, dễ sai giá hoặc sai trang đích."
        solution={[
          "Tự xây job chạy mỗi sáng: lấy video mới trên kênh TikTok, nhận diện sản phẩm trong video, đối chiếu giá và tồn kho với web shop.",
          "Tự động gắn khung giá vào video, đăng lên Facebook Page kèm nút Shop now, rồi tạo ad từ chính bài đăng để tương tác dồn về một chỗ.",
          "Đặt luật an toàn: video chưa đủ thông tin hoặc có rủi ro sai giá được giữ lại chờ người duyệt; hàng sắp hết không chạy ads.",
          "Đo đơn thật bằng UTM theo từng ad set, đối chiếu với đơn trên web thay vì chỉ tin Pixel.",
        ]}
        result={["Test sản phẩm từ TikTok sang Meta mỗi ngày, gần như không cần thao tác tay", "Giá, tồn kho, trang đích luôn khớp với web shop", "Đo được đơn thật theo từng ad set", "Dùng thử pipeline ở mục Auto Ads bên dưới"]}
      />
    </div>
  );
}

function Global() {
  return (
    <Pss
      problem="Dự án freelance Dropshipping thị trường Mỹ & châu Âu (06/2021 – 10/2022): cần tìm sản phẩm thắng nhanh và scale có lãi ròng với ngân sách USD."
      solution={[
        "Nghiên cứu hành vi tiêu dùng phương Tây, test 7–8 sản phẩm mới mỗi tuần trên Shopify/ShopBase.",
        "Tự thiết lập Meta Pixel + CAPI để chuẩn hóa tín hiệu Purchase.",
        "Tối ưu AOV và phễu thanh toán để giữ biên lợi nhuận khi tăng ngân sách.",
      ]}
      result={["Tháng cao điểm: ~40.000 USD chi phí → ~90.400 USD doanh thu", "ROAS 2,26x có lãi ròng", "Chi phí TB ~1.300 USD/ngày, ngày cao nhất 1.500–2.500 USD"]}
    />
  );
}

function Ai() {
  return (
    <div className="space-y-4">
      <figure className="glass overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="images/ads-optimizer.jpg" alt="Telegram Mini App Ads Optimizer" className="w-full" />
        <figcaption className="border-t border-line px-4 py-2.5 text-xs text-muted">
          Ads Optimizer — Telegram Mini App tự phát triển. Dùng thử bản demo ở mục Dùng thử bên dưới.
        </figcaption>
      </figure>
      <div className="grid gap-3 sm:grid-cols-2">
        {aiTools.map((t) => (
          <div key={t.name} className="glass p-6">
            <p className="font-bold">{t.name}</p>
            <p className="mt-1 text-xs text-muted">{t.tech}</p>
            <p className="mt-3 text-[15px] leading-relaxed text-fg/85">{t.impact}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        <span className="chip text-lime">Rút ngắn 60% thời gian research</span>
        <span className="chip text-lime">Thu SĐT 25–30% → 70%</span>
        <span className="chip text-lime">Báo cáo tự động mỗi sáng</span>
      </div>
    </div>
  );
}

const vnf = (n: number, d = 0) => n.toLocaleString("vi-VN", { maximumFractionDigits: d, minimumFractionDigits: d });
const toIdx = (v: unknown) => (v === null || v === undefined || v === "" ? null : Number(v));
type TtRow = (typeof tiktokMonthly)[number];

function TiktokChart() {
  const [active, setActive] = useState<number | null>(null);
  const d = active !== null ? tiktokMonthly[active] : null;
  return (
    <div className="glass p-4 sm:p-6">
      <div>
        <p className="label">TikTok Seller Center · Seleen.me · T07/2025 – T11/2026</p>
        <h3 className="mt-1 text-lg font-bold">Tăng trưởng GMV & ROI GMV Max theo tháng</h3>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2 text-center sm:gap-3">
        {[
          [d ? `GMV ${d.month}` : "GMV TB/tháng 2026", d ? `x${vnf(d.gmv / 100, 1)}` : "x18", "text-fg"],
          [d ? `CPO ${d.month}` : "CPO 2026", d ? `${vnf(d.cpo)}đ` : "7.211đ", "text-brand"],
          [d ? `ROI ${d.month}` : "ROI 2026", d ? `${vnf(d.roi, 1)}x` : "50,7x", "text-lime"],
        ].map(([k, v, c]) => (
          <div key={k} className="rounded-xl border border-line bg-white/[0.03] px-2 py-2.5">
            <p className="truncate text-[11px] text-muted sm:text-xs">{k}</p>
            <p className={`mt-0.5 text-base font-extrabold sm:text-xl ${c}`}>{v}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 h-[280px] sm:h-[340px]">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={tiktokMonthly}
            margin={{ top: 10, right: 0, left: -14, bottom: 0 }}
            onMouseMove={(st) => setActive(toIdx(st?.activeTooltipIndex))}
            onMouseLeave={() => setActive(null)}
          >
            <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.06)" />
            <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#8a93a8" }} tickLine={false} axisLine={false} interval="preserveStartEnd" />
            <YAxis yAxisId="g" tick={{ fontSize: 10, fill: "#8a93a8" }} tickFormatter={(v) => `x${v / 100}`} tickLine={false} axisLine={false} />
            <YAxis yAxisId="r" orientation="right" tick={{ fontSize: 10, fill: "#d4ff3f" }} tickFormatter={(v) => `${v}x`} tickLine={false} axisLine={false} width={36} />
            <Tooltip content={<TtTip />} cursor={{ fill: "rgba(255,255,255,0.06)" }} />
            <Legend verticalAlign="top" height={26} iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12, color: "#8a93a8" }} />
            <ReferenceLine yAxisId="g" x="T11/25" stroke="#d4ff3f" strokeDasharray="4 4" label={{ value: "Tiếp nhận", position: "insideTopLeft", fill: "#d4ff3f", fontSize: 11 }} />
            <Bar yAxisId="g" name="GMV (so với T10/2025)" dataKey="gmv" radius={[4, 4, 0, 0]} maxBarSize={22} fill="#5b8cff">
              {tiktokMonthly.map((m, i) => (
                <Cell key={m.month} fill={i >= 4 ? "#5b8cff" : "#3a4256"} />
              ))}
            </Bar>
            <Line yAxisId="r" name="ROI" dataKey="roi" stroke="#d4ff3f" strokeWidth={2.5} dot={{ r: 3, fill: "#d4ff3f" }} activeDot={{ r: 6, fill: "#d4ff3f", stroke: "#06080d", strokeWidth: 2 }} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
      <p className="mt-3 text-xs text-muted">Rê chuột hoặc chạm vào từng tháng để xem chi tiết. Cột xám: trước khi tiếp nhận. Số tuyệt đối đã ẩn, GMV hiển thị dạng bội số so với T10/2025. ROI GMV Max = GMV / chi phí QC, tính trên toàn bộ GMV của shop (gồm cả đơn tự nhiên). T12/2026 chưa trọn tháng nên không đưa vào.</p>
    </div>
  );
}

function TtTip({ active, payload }: { active?: boolean; payload?: { payload: TtRow }[] }) {
  if (!active || !payload?.length) return null;
  const m = payload[0].payload;
  const i = tiktokMonthly.findIndex((x) => x.month === m.month);
  const prev = i > 0 ? tiktokMonthly[i - 1] : null;
  const mom = prev && prev.gmv > 0 ? ((m.gmv - prev.gmv) / prev.gmv) * 100 : null;
  return (
    <div className="min-w-[210px] rounded-xl border border-white/10 bg-[#0d1220]/95 px-3.5 py-3 text-xs shadow-xl backdrop-blur">
      <div className="mb-2 flex items-center justify-between gap-3">
        <span className="text-sm font-bold text-fg">{m.month}</span>
        <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-muted">{i >= 4 ? "Huy vận hành" : "Trước tiếp nhận"}</span>
      </div>
      <Row dot="#5b8cff" k="GMV so với T10/2025" v={`x${vnf(m.gmv / 100, 1)}`} />
      <Row k="Số đơn so với T10/2025" v={`x${vnf(m.orders / 100, 1)}`} />
      <Row dot="#d4ff3f" k="ROI" v={`${vnf(m.roi, 1)}x`} />
      <Row k="CPO" v={`${vnf(m.cpo)}đ`} />
      {mom !== null && <Row k="GMV so với tháng trước" v={`${mom >= 0 ? "+" : ""}${vnf(mom)}%`} color={mom >= 0 ? "#2ee59d" : "#ff6b6b"} />}
    </div>
  );
}
