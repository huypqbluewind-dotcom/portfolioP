"use client";

import { useState } from "react";
import { aiTools, caseTabs, kolCampaigns, tiktokStats, type CaseKey } from "@/data/portfolio";
import EdupiaChart from "./EdupiaChart";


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
        result={["73,7 tỷ doanh thu / 17 tháng", "Đỉnh 7,9 tỷ (T06/2026), ROAS 3,91x", "Qualified Lead lên 60%", "Tỷ lệ chốt 18% → 26%", "Trung bình 120% mục tiêu doanh thu/tháng"]}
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
            <p className="mt-2 text-sm font-semibold text-lime">Babilala – Uniclass 1,5–2 tỷ/tháng · ROAS 2,0–2,5x · -20% CPA</p>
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
            <p className={`text-xs font-semibold ${s.good ? "text-good" : "text-bad"}`}>{s.delta} vs 3 tháng trước</p>
          </div>
        ))}
      </div>
      <figure className="glass overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="images/tiktok-gmv-max.png" alt="Báo cáo TikTok Seller Center 90 ngày" className="w-full bg-white" />
        <figcaption className="border-t border-line px-4 py-2.5 text-xs text-muted">Báo cáo thực tế từ TikTok Seller Center (90 ngày) · ngành Thời trang</figcaption>
      </figure>
      <Pss
        problem="Shop thời trang trên TikTok Shop cần tăng sản lượng đơn nhưng phải giữ chặt chi phí trên mỗi đơn hàng (CPO)."
        solution={[
          "Tối ưu thuật toán phân phối tự động GMV Max trên TikTok Seller Center.",
          "Chọn lọc nhóm Hero SKU có tỷ lệ chuyển đổi cao và biên lợi nhuận tốt.",
          "Duy trì nhịp ra đơn đều qua hệ thống video ngắn.",
        ]}
        result={["ROI 57,62x", "5.224 đơn / 90 ngày", "CPO 6.461đ (-18%)", "Chi phí giảm 10,6% nhưng doanh thu tăng 12%"]}
      />
    </div>
  );
}

function Global() {
  return (
    <Pss
      problem="Dropshipping thị trường Mỹ & châu Âu (06/2021 – 10/2022): cần tìm sản phẩm thắng nhanh và scale có lãi ròng với ngân sách USD."
      solution={[
        "Nghiên cứu hành vi tiêu dùng phương Tây, test 7–8 sản phẩm mới mỗi tuần trên Shopify/ShopBase.",
        "Tự thiết lập Meta Pixel + CAPI để chuẩn hóa tín hiệu Purchase.",
        "Tối ưu AOV và phễu thanh toán để giữ biên lợi nhuận khi tăng ngân sách.",
      ]}
      result={["1.500–2.500 USD/ngày giai đoạn cao điểm", "~90.400 USD doanh thu/tháng", "~40.000 USD chi phí → ROAS 2,26x có lãi ròng"]}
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
