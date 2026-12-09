"use client";

import { useRef, useState } from "react";
import AdsOptimizerDemo from "./AdsOptimizerDemo";

type Tab = "todo" | "manage" | "log" | "report";

const features: { tab: Tab; icon: string; title: string; body: string }[] = [
  { tab: "todo", icon: "🎯", title: "Tự đề xuất việc cần làm mỗi ngày", body: "So CPA với mục tiêu, chỉ ra nhóm cần tắt, giảm hay tăng ngân sách và giải thích lý do. Áp dụng từng đề xuất hoặc tất cả cùng lúc." },
  { tab: "manage", icon: "📊", title: "Một màn hình cho nhiều tài khoản", body: "Gom chi tiêu, kết quả, CPA của Meta và TikTok. Lọc theo nền tảng, thời gian, tìm kiếm, sắp xếp, bật/tắt hàng loạt." },
  { tab: "log", icon: "⚡", title: "Thao tác ngay, hoàn tác được", body: "Mọi lệnh bật/tắt, đổi ngân sách đều được ghi nhật ký kèm giờ và hoàn tác bằng một chạm." },
  { tab: "report", icon: "📈", title: "Nối với báo cáo doanh thu", body: "Đối soát doanh thu, chi phí, ROAS theo từng nhóm. Đổi tỷ lệ chốt và giá trị đơn để thấy chất lượng lead ảnh hưởng ROAS ra sao." },
];

export default function DemoSection() {
  const [tab, setTabState] = useState<Tab>("todo");
  const phone = useRef<HTMLDivElement>(null);
  const pick = (t: Tab) => {
    setTabState(t);
    // Trên điện thoại: cuộn lên khung app để thấy ngay màn hình vừa chọn
    if (window.innerWidth < 1024) phone.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1fr_440px] lg:gap-12">
      <div className="order-2 lg:order-1">
        <span className="chip text-[11px]">Telegram Mini App · Meta Marketing API · TikTok Ads API · Cloudflare Workers</span>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
          Bản demo dưới đây mô phỏng đúng luồng làm việc của app thật. Chọn một tính năng để mở màn hình tương ứng, rồi thao tác trực tiếp trên điện thoại.
        </p>
        <ul className="mt-6 space-y-2.5">
          {features.map((f) => {
            const active = tab === f.tab;
            return (
              <li key={f.tab}>
                <button
                  onClick={() => pick(f.tab)}
                  className={`glass flex w-full gap-4 p-4 text-left transition sm:p-5 ${active ? "!border-lime/40 bg-lime/[0.06]" : "hover:!border-white/20"}`}
                >
                  <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl text-xl ${active ? "bg-lime/15" : "bg-white/5"}`}>{f.icon}</span>
                  <span>
                    <span className={`block font-bold ${active ? "text-lime" : ""}`}>{f.title}</span>
                    <span className="mt-1 block text-[14px] leading-relaxed text-muted">{f.body}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <p className="mt-4 text-xs text-muted">Toàn bộ số liệu trong demo là dữ liệu mô phỏng.</p>
      </div>
      <div ref={phone} className="order-1 scroll-mt-20 lg:order-2 lg:sticky lg:top-24">
        <AdsOptimizerDemo tab={tab} onTab={setTabState} />
      </div>
    </div>
  );
}
