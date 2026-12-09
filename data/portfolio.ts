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
    "Chuyên gia Performance Marketing với hơn 6 năm thực chiến, trực tiếp quản trị ngân sách 2–2,5 tỷ VNĐ/tháng và thúc đẩy tăng trưởng doanh thu đa thị trường (Việt Nam, Mỹ, Châu Âu).",
    "Thế mạnh cốt lõi trong việc xây dựng chiến lược vít ngân sách đa nền tảng (Meta, TikTok, Zalo), tối ưu chuyển đổi toàn phễu bằng dữ liệu và tự động hóa quy trình vận hành thông qua AI & Marketing Automation để tối đa hóa biên lợi nhuận.",
  ],
};

export const heroKpis = [
  { value: 2.5, prefix: "", suffix: " tỷ", decimals: 1, label: "Ngân sách quản trị / tháng", note: "2,0 – 2,5 tỷ VNĐ" },
  { value: 73.7, prefix: "", suffix: " tỷ", decimals: 1, label: "Doanh thu Edupia / 17 tháng", note: "ROAS TB 2,42x" },
  { value: 57.62, prefix: "", suffix: "x", decimals: 2, label: "ROI TikTok Shop GMV Max", note: "1,94 tỷ GMV / 90 ngày" },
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
    value: "73,7 tỷ VNĐ / 17 tháng",
    context: "Đỉnh 7,9 tỷ/tháng (T06/2026), ROAS TB 2,42x (3,0–3,5x giai đoạn tăng trưởng), giảm 20% CPA.",
  },
  {
    metric: "TikTok Shop GMV Max",
    value: "ROI 57,62x",
    context: "33,75 triệu chi phí → 5.224 đơn, 1,94 tỷ GMV. CPO chỉ 6.461 VNĐ (ngành Thời trang).",
  },
  {
    metric: "Global Ecommerce (US & EU)",
    value: "~90.400 USD/tháng",
    context: "Ngân sách cao điểm 1.500–2.500 USD/ngày, ROAS tổng hợp 2,26x có lãi ròng.",
  },
  {
    metric: "Tự động hóa & tỷ lệ chốt",
    value: "70% thu SĐT",
    context: "AI Chatbot nâng tỷ lệ để lại số từ 25–30% lên 70%; tỷ lệ chốt Sales từ 18% lên 26%.",
  },
];

// Nguồn: Power BI nội bộ (Hình 1 trong portfolio). Đơn vị: tỷ VNĐ.
// Chi phí = Doanh thu / ROAS (làm tròn) — tổng khớp 30,4 tỷ.
export const edupiaMonthly = [
  { month: "T05/25", revenue: 1.1, roas: 0.7 },
  { month: "T06/25", revenue: 1.3, roas: 1.0 },
  { month: "T07/25", revenue: 4.7, roas: 2.8 },
  { month: "T08/25", revenue: 4.1, roas: 2.3 },
  { month: "T09/25", revenue: 5.2, roas: 3.4 },
  { month: "T10/25", revenue: 4.3, roas: 2.4 },
  { month: "T11/25", revenue: 3.9, roas: 2.1 },
  { month: "T12/25", revenue: 4.1, roas: 2.1 },
  { month: "T01/26", revenue: 3.7, roas: 2.1 },
  { month: "T02/26", revenue: 2.1, roas: 2.0 },
  { month: "T03/26", revenue: 4.4, roas: 2.0 },
  { month: "T04/26", revenue: 4.1, roas: 1.9 },
  { month: "T05/26", revenue: 5.3, roas: 2.7 },
  { month: "T06/26", revenue: 7.9, roas: 3.9 },
  { month: "T07/26", revenue: 7.1, roas: 3.2 },
  { month: "T08/26", revenue: 6.4, roas: 2.9 },
  { month: "T09/26", revenue: 3.9, roas: 2.9 },
].map((m) => ({ ...m, cost: Math.round((m.revenue / m.roas) * 100) / 100 }));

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
  { key: "edupia", label: "Edupia 73,7 tỷ", industry: "EdTech" },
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
  { label: "Doanh thu gộp", value: "1.944.553.277đ", delta: "+11,98%", good: true },
  { label: "Chi phí quảng cáo", value: "33.750.165đ", delta: "-10,61%", good: true },
  { label: "Đơn hàng (SKU)", value: "5.224", delta: "+9,06%", good: true },
  { label: "CPO", value: "6.461đ", delta: "-18,03%", good: true },
  { label: "ROI", value: "57,62", delta: "+25,29%", good: true },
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
        results: ["-20% CPA", "ROAS 3–3,5x giai đoạn tăng trưởng", "6–7 tỷ/tháng", "Chốt 18% → 26%"],
      },
      {
        name: "Dự án Babilala – Uniclass",
        period: "03/2023 – 12/2024",
        points: [
          "Triển khai Meta Ads, thử nghiệm TikTok Ads và TikTok Shop.",
          "Phối hợp chiến dịch KOL đạt 6 triệu lượt tiếp cận, 36 triệu lượt xem.",
        ],
        results: ["-20% CPA", "ROAS 2–2,5x", "1,5–2 tỷ/tháng"],
      },
    ],
  },
  {
    company: "Global Ecommerce – Dropshipping",
    role: "Performance Marketing · US & EU",
    period: "06/2021 – 10/2022",
    projects: [
      {
        name: "Shopify / ShopBase",
        period: "",
        points: [
          "Nghiên cứu thị trường, test 7–8 sản phẩm/tuần tại Mỹ và châu Âu.",
          "Product Testing, Creative Testing và Budget Scaling trên Meta Ads; tối ưu phễu, AOV.",
        ],
        results: ["1.500–2.500 USD/ngày", "~90.400 USD/tháng", "ROAS 2,26x"],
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
