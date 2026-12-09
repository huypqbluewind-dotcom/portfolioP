// Toàn bộ nội dung portfolio nằm ở file này — sửa số liệu / câu chữ tại đây.

export const profile = {
  name: "Phan Quang Huy",
  title: "Performance Marketing",
  tagline: "Growth Strategy & AI Automation",
  email: "QuanghuyMkt79@gmail.com",
  phone: "0372 160 496",
  zalo: "https://zalo.me/0372160496",
  cv: "cv/Phan-Quang-Huy-CV.pdf", // file nằm trong public/cv — thay file này khi cập nhật CV
  since: "05/2020",
  markets: "Việt Nam · Mỹ · Châu Âu",
  summary: [
    "Performance Marketer với hơn 6 năm kinh nghiệm thực chiến tại Việt Nam, Mỹ và châu Âu, trực tiếp quản trị ngân sách quảng cáo 2–2,5 tỷ VNĐ/tháng và chịu trách nhiệm về doanh thu, ROAS.",
    "Thế mạnh: scale ngân sách đa nền tảng (Meta, TikTok, Zalo) có kiểm soát, tối ưu chuyển đổi toàn phễu bằng dữ liệu và tự động hóa vận hành bằng AI để giữ biên lợi nhuận khi mở rộng.",
  ],
};

export const heroKpis = [
  { value: 2.5, prefix: "", suffix: " tỷ", decimals: 1, label: "Ngân sách quản trị / tháng", note: "2,0 – 2,5 tỷ VNĐ" },
  { value: 7.2, prefix: "", suffix: " lần", decimals: 1, label: "Tăng trưởng doanh thu Edupia", note: "T05/2025 → T06/2026 · ROAS TB 2,42x" },
  { value: 18, prefix: "", suffix: " lần", decimals: 0, label: "Tăng trưởng GMV TikTok Shop", note: "~30 tr → ~540 tr/tháng · ROI 50,7x" },
  { value: 70, prefix: "", suffix: "%", decimals: 0, label: "Tỷ lệ thu SĐT nhờ AI Chatbot", note: "từ 25–30%" },
];

export const highlights = [
  {
    metric: "Quy mô ngân sách",
    value: "2,0 – 2,5 tỷ VNĐ/tháng",
    context: "Quản trị đồng thời nhiều Business Manager & tài khoản quảng cáo trên Meta, TikTok, Zalo.",
  },
  {
    metric: "Doanh thu & ROAS (Edupia)",
    value: "Doanh thu x7,2 sau 13 tháng",
    context: "ROAS TB 2,42x trong 17 tháng, đỉnh 3,9x (T06/2026); 3 tháng liên tiếp đạt mức cao nhất (T06–T08/2026); giảm 20% CPA.",
  },
  {
    metric: "TikTok Shop GMV Max (Seleen.me)",
    value: "GMV tăng ~18 lần",
    context: "Tiếp nhận T11/2025 khi GMV ~30 triệu/tháng → TB ~540 triệu/tháng năm 2026, đỉnh 740 triệu. 119,6 triệu chi phí QC → 6,07 tỷ GMV, 16.587 đơn, CPO 7.211đ.",
  },
  {
    metric: "Global Ecommerce (US & EU) · Freelance",
    value: "~90.400 USD/tháng",
    context: "Tháng cao điểm: ~40.000 USD chi phí (TB ~1.300 USD/ngày, ngày cao nhất 1.500–2.500 USD), ROAS tổng hợp 2,26x có lãi ròng.",
  },
  {
    metric: "Tự động hóa & tỷ lệ chốt",
    value: "70% thu SĐT",
    context: "AI Chatbot nâng tỷ lệ để lại số từ 25–30% lên 70%; tỷ lệ chốt Sales từ 18% lên 26%.",
  },
];

// Nguồn: Power BI nội bộ. Số tuyệt đối đã ẩn để bảo mật dữ liệu công ty cũ.
// revenue = CHỈ SỐ doanh thu (T05/2025 = 100). cost dùng cùng thang đo nên ROAS = revenue / cost giữ nguyên.
export const edupiaMonthly = [
  { month: "T05/25", revenue: 100, roas: 0.7 },
  { month: "T06/25", revenue: 118, roas: 1.0 },
  { month: "T07/25", revenue: 427, roas: 2.8 },
  { month: "T08/25", revenue: 373, roas: 2.3 },
  { month: "T09/25", revenue: 473, roas: 3.4 },
  { month: "T10/25", revenue: 391, roas: 2.4 },
  { month: "T11/25", revenue: 355, roas: 2.1 },
  { month: "T12/25", revenue: 373, roas: 2.1 },
  { month: "T01/26", revenue: 336, roas: 2.1 },
  { month: "T02/26", revenue: 191, roas: 2.0 },
  { month: "T03/26", revenue: 400, roas: 2.0 },
  { month: "T04/26", revenue: 373, roas: 1.9 },
  { month: "T05/26", revenue: 482, roas: 2.7 },
  { month: "T06/26", revenue: 718, roas: 3.9 },
  { month: "T07/26", revenue: 645, roas: 3.2 },
  { month: "T08/26", revenue: 582, roas: 2.9 },
  { month: "T09/26", revenue: 355, roas: 2.9 },
].map((m) => ({ ...m, cost: Math.round(m.revenue / m.roas) }));

export const pillars = [
  {
    title: "Creative Testing Framework",
    body: "Nghiên cứu nỗi đau khách hàng và dữ liệu hội thoại thực tế để bóc tách Insight → ma trận Angle, Hook 3 giây đầu và định dạng (UGC, KOL Review, So sánh, Problem–Solution). Test 30–40 creative mới/tháng, lọc mẫu thắng theo CPA/ROAS thực rồi nhân bản biến thể.",
    tags: ["30–40 creative/tháng", "Hook 3s", "Iteration"],
  },
  {
    title: "Full-Funnel & Tracking Data",
    body: "Đo lường đa tầng: Meta Pixel, Conversion API, GTM, GA4, UTM, đồng bộ CRM/Power BI. Đánh giá quảng cáo đến tận tỷ lệ Qualified Lead và doanh thu thực thu, không dừng ở CTR, CPM.",
    tags: ["CAPI", "GA4", "CRM → Power BI"],
  },
  {
    title: "Disciplined Budget Scaling",
    body: "Kết hợp Vertical Scaling (tăng ngân sách theo ngưỡng an toàn trên nhóm ổn định) và Horizontal Scaling (mở tệp, đa dạng định dạng, nhân bản cấu trúc sang nhiều tài khoản/BM) để giữ biên lợi nhuận khi mở rộng.",
    tags: ["Vertical", "Horizontal", "Multi-BM"],
  },
  {
    title: "AI & Ops Automation",
    body: "AI Agent nghiên cứu thị trường, AI Chatbot xử lý từ chối 24/7, và ứng dụng Ads Optimizer tự phát triển kết nối API Meta & TikTok để cảnh báo vượt ngưỡng CPA và điều chỉnh ngân sách tức thì.",
    tags: ["AI Agent", "Chatbot 24/7", "Ads API"],
  },
];

export type CaseKey = "edupia" | "kol" | "tiktok" | "global" | "ai";

export const caseTabs: { key: CaseKey; label: string; industry: string }[] = [
  { key: "edupia", label: "Edupia x7,2", industry: "EdTech" },
  { key: "kol", label: "KOL/KOC", industry: "EdTech" },
  { key: "tiktok", label: "TikTok Shop", industry: "E-commerce" },
  { key: "global", label: "Global Dropship", industry: "E-commerce" },
  { key: "ai", label: "AI & Automation", industry: "Vận hành" },
];

export const kolCampaigns = [
  { name: "Bino chém tiếng Anh", img: "images/kol-1.jpg", angle: "Định vị chuyên gia ngôn ngữ, đánh vào nỗi lo luyện thi IELTS sớm.", stats: [["16,3K", "tương tác"], ["1,5K", "chia sẻ"]] },
  { name: "Ba Em Bé Lai (Gia đình)", img: "images/kol-2.jpg", angle: "Tình huống đời thực về điểm số cuối kỳ, kèm ưu đãi học thử miễn phí.", stats: [["57,5K", "thích"], ["1,4K", "bình luận"]] },
  { name: "Gia đình Lý Hải – Minh Hà", img: "images/kol-3.jpg", angle: "Chơi nối chữ tiếng Anh tự nhiên tại nhà, tạo độ tin cậy cao.", stats: [["34,6K", "thích"], ["Hàng triệu", "lượt xem"]] },
  { name: "Ca sĩ Bảo Thy × Babilala", img: "images/kol-4.jpg", angle: "Góc nhìn mẹ bỉm hiện đại cho con tiếp xúc tiếng Anh sớm.", stats: [["131,6K", "thích"], ["2.000", "bình luận"]] },
  { name: "Salim & Bé Pam × Babilala Class", img: "images/kol-5.jpg", angle: "Storytelling trải nghiệm học 15–20 phút mỗi tối, kèm link chuyển đổi trực tiếp.", stats: [["59,6K", "thích"], ["1,2K", "chia sẻ"]] },
];

export const tiktokStats = [
  { label: "GMV 2026 (đến 9/12)", value: "6,07 tỷ", delta: "TB ~540 triệu/tháng", good: true },
  { label: "Tăng trưởng GMV/tháng", value: "~18 lần", delta: "so với T10/2025 (~30 triệu)", good: true },
  { label: "Chi phí QC 2026", value: "119,6 triệu", delta: "~2% GMV", good: true },
  { label: "Đơn hàng 2026", value: "16.587", delta: "Giá trị TB ~366K/đơn", good: true },
  { label: "ROI GMV Max 2026", value: "50,7x", delta: "CPO 7.211đ", good: true },
];

// Seleen.me – GMV & chi phí QC theo tháng (triệu VNĐ), CPO (VNĐ), dữ liệu TikTok Seller Center. Huy tiếp nhận từ T11/2025.
export const tiktokMonthly = [
  { month: "T07/25", gmv: 0.4, roi: 1.2, orders: 1, spend: 0.32, cpo: 322803 },
  { month: "T08/25", gmv: 4.1, roi: 23.5, orders: 10, spend: 0.18, cpo: 17640 },
  { month: "T09/25", gmv: 28.8, roi: 5.2, orders: 73, spend: 5.54, cpo: 75913 },
  { month: "T10/25", gmv: 29.9, roi: 9.1, orders: 80, spend: 3.27, cpo: 40814 },
  { month: "T11/25", gmv: 124.8, roi: 30.1, orders: 339, spend: 4.14, cpo: 12221 },
  { month: "T12/25", gmv: 158.5, roi: 32.3, orders: 422, spend: 4.9, cpo: 11611 },
  { month: "T01/26", gmv: 379.4, roi: 38.4, orders: 997, spend: 9.89, cpo: 9915 },
  { month: "T02/26", gmv: 95.3, roi: 25.7, orders: 276, spend: 3.71, cpo: 13432 },
  { month: "T03/26", gmv: 522.4, roi: 49.2, orders: 1504, spend: 10.63, cpo: 7065 },
  { month: "T04/26", gmv: 612.3, roi: 44.3, orders: 1653, spend: 13.81, cpo: 8354 },
  { month: "T05/26", gmv: 646.8, roi: 124.0, orders: 1798, spend: 5.21, cpo: 2900 },
  { month: "T06/26", gmv: 623.2, roi: 47.9, orders: 1723, spend: 13.0, cpo: 7546 },
  { month: "T07/26", gmv: 580.2, roi: 49.5, orders: 1606, spend: 11.73, cpo: 7303 },
  { month: "T08/26", gmv: 521.2, roi: 40.1, orders: 1413, spend: 12.99, cpo: 9194 },
  { month: "T09/26", gmv: 655.3, roi: 40.2, orders: 1780, spend: 16.31, cpo: 9161 },
  { month: "T10/26", gmv: 740.0, roi: 90.2, orders: 1992, spend: 8.21, cpo: 4119 },
  { month: "T11/26", gmv: 561.3, roi: 52.4, orders: 1486, spend: 10.71, cpo: 7209 },
];

export const aiTools = [
  {
    name: "Ads Optimizer (Telegram Mini App)",
    tech: "Meta Marketing API, TikTok Ads API, Cloudflare Workers, Power BI",
    impact: "Gom chỉ số mọi tài khoản về một màn hình; tự phát hiện nhóm vượt ngưỡng CPR/CPA và đề xuất tắt/giảm ngân sách 1 chạm kèm nhật ký hoàn tác.",
  },
  {
    name: "AI Chatbot tư vấn & chốt lead",
    tech: "LLM Prompt Engineering, kịch bản xử lý phản đối đa tầng",
    impact: "Tư vấn khóa học và xử lý băn khoăn của phụ huynh 24/7, nâng tỷ lệ thu SĐT từ 25–30% lên 70%.",
  },
  {
    name: "AI Research & Creative Pipeline",
    tech: "AI Agent phân tích đối thủ & dữ liệu hội thoại khách hàng",
    impact: "Rút ngắn 60% thời gian nghiên cứu Insight; tổng hợp từ khóa nỗi đau từ lịch sử chat để đề xuất Hook, Angle.",
  },
  {
    name: "Auto Reporting & Social Publishing",
    tech: "Đồng bộ dữ liệu Ads – CRM – Power BI",
    impact: "Bỏ thao tác tổng hợp báo cáo thủ công mỗi sáng; tự lên lịch và xuất bản nội dung vệ tinh trên Fanpage.",
  },
];

export const skills = [
  {
    group: "Paid Media & Scaling",
    items: ["Meta Ads", "TikTok Ads", "TikTok Shop GMV Max", "Zalo Ads", "Media Planning", "Dự báo CPA/ROAS", "Vertical & Horizontal Scaling", "Multi-BM"],
  },
  {
    group: "Creative & Growth",
    items: ["Creative Testing", "Product Testing", "A/B Testing", "Retargeting đa tầng", "CRO Landing Page", "Tối ưu AOV", "KOL/KOC Performance"],
  },
  {
    group: "Data & Ecommerce",
    items: ["GA4", "Meta Pixel", "Conversion API", "GTM", "UTM Tracking", "CRM / Power BI", "Shopify", "ShopBase", "TikTok Seller Center"],
  },
  {
    group: "AI & Automation",
    items: ["Telegram Mini App", "Cloudflare Workers", "Ads API", "AI Agent", "AI Chatbot", "AI Content & Video"],
  },
];



// Kinh nghiệm — theo CV.
export const experience = [
  {
    company: "Seleen.me – TikTok Shop thời trang",
    role: "TikTok Shop Performance · Freelance",
    period: "11/2025 – nay",
    projects: [
      {
        name: "TikTok Shop GMV Max",
        period: "",
        points: [
          "Tiếp nhận shop khi GMV chỉ ~30 triệu/tháng; vận hành GMV Max, chọn Hero SKU, duy trì nhịp video ngắn.",
          "Năm 2026: 6,07 tỷ GMV, 16.587 đơn với 119,6 triệu chi phí QC; đỉnh 740 triệu (T10/2026).",
        ],
        results: ["GMV ~18 lần/tháng", "ROI 50,7x", "CPO 7.211đ"],
      },
    ],
  },
  {
    company: "Educa Corporation",
    role: "Performance Marketing",
    period: "03/2023 – 09/2026",
    projects: [
      {
        name: "Dự án Edupia",
        period: "01/2025 – 09/2026",
        points: [
          "Quản trị ngân sách 2–2,5 tỷ VNĐ/tháng; lập Media Plan, dự báo CPA, ROAS và sản lượng chuyển đổi trên nhiều BM.",
          "Xây dựng Creative Testing Framework, test 30–40 creative/tháng, nhân bản winning creative.",
          "Tự thiết lập tracking Pixel, CAPI, GTM, GA4, UTM và kết nối CRM/BI.",
          "Phát triển Edupia AI thành sản phẩm tiềm năng; đạt trung bình 120% mục tiêu doanh thu/tháng.",
        ],
        results: ["-20% CPA", "ROAS TB 2,42x · đỉnh 3,9x", "Doanh thu x7,2 (T05/25 → T06/26)", "Chốt 18% → 26%"],
      },
      {
        name: "Dự án Babilala – Uniclass",
        period: "03/2023 – 12/2024",
        points: [
          "Triển khai Meta Ads, thử nghiệm TikTok Ads và TikTok Shop.",
          "Phối hợp chiến dịch KOL đạt 6 triệu lượt tiếp cận, 36 triệu lượt xem.",
        ],
        results: ["-20% CPA", "ROAS 2–2,5x", "36 triệu view KOL"],
      },
    ],
  },
  {
    company: "Global Ecommerce – Dropshipping (Freelance)",
    role: "Performance Marketing Freelancer · US & EU",
    period: "06/2021 – 10/2022",
    projects: [
      {
        name: "Shopify / ShopBase",
        period: "",
        points: [
          "Nghiên cứu thị trường, test 7–8 sản phẩm/tuần tại Mỹ và châu Âu.",
          "Product Testing, Creative Testing và Budget Scaling trên Meta Ads; tối ưu phễu, AOV.",
        ],
        results: ["~40.000 USD chi phí/tháng cao điểm", "~90.400 USD doanh thu/tháng", "ROAS 2,26x"],
      },
    ],
  },
  {
    company: "Vuihoc.vn",
    role: "Digital Marketing",
    period: "05/2020 – 05/2021",
    projects: [
      {
        name: "Meta Ads",
        period: "",
        points: ["Ngân sách ~300 triệu VNĐ/tháng; test creative, landing page, retargeting và tối ưu chất lượng lead."],
        results: ["100% KPI cá nhân"],
      },
    ],
  },
];
