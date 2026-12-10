import CaseStudies from "@/components/CaseStudies";
import ChatbotDemo from "@/components/ChatbotDemo";
import HeroDashboard from "@/components/HeroDashboard";
import SeleenPipelineDemo from "@/components/SeleenPipelineDemo";
import DemoSection from "@/components/DemoSection";
import { CountUp, Glass, Reveal, Section } from "@/components/ui";
import { experience, heroKpis, highlights, pillars, profile, skills } from "@/data/portfolio";

const nav = [
  ["ket-qua", "Kết quả"],
  ["case-study", "Case study"],
  ["phuong-phap", "Phương pháp"],
  ["demo", "Ads Optimizer"],
  ["chatbot", "AI Chatbot"],
  ["auto-ads", "Auto Ads"],
  ["kinh-nghiem", "Kinh nghiệm"],
];

const stack = ["Meta Ads", "TikTok Ads", "TikTok Shop GMV Max", "Zalo Ads", "Conversion API", "GA4", "GTM", "Power BI", "Shopify", "Cloudflare Workers", "Telegram Mini App", "AI Agent", "LLM Chatbot"];

const pillarIcons = ["◐", "⌁", "↗", "✦"];

export default function Home() {
  const tel = profile.phone.replace(/\s/g, "");
  return (
    <>
      <div className="bg-scene" />

      {/* NAV dạng viên thuốc nổi */}
      <header className="fixed inset-x-0 top-3 z-40 px-3">
        <div className="mx-auto flex max-w-[860px] items-center gap-2 rounded-full border border-[#5b8cff]/50 bg-gradient-to-b from-[#202b4a] to-[#151d33] py-1.5 pl-4 pr-1.5 shadow-[0_0_0_1px_rgba(91,140,255,0.15),0_12px_40px_-8px_rgba(91,140,255,0.45),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl">
          <a href="#top" className="shrink-0 text-sm font-extrabold tracking-tight">
            PQH<span className="text-lime">.</span>
          </a>
          <nav className="flex flex-1 gap-0.5 overflow-x-auto text-[13px] [scrollbar-width:none]">
            {nav.map(([id, label]) => (
              <a key={id} href={`#${id}`} className="shrink-0 rounded-full px-3 py-1.5 font-semibold text-white/90 transition hover:bg-white/15 hover:text-white">
                {label}
              </a>
            ))}
          </nav>
          <a href="#lien-he" className="shrink-0 rounded-full bg-lime px-4 py-1.5 text-[13px] font-bold text-black transition hover:brightness-110">
            Liên hệ
          </a>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-4">
        {/* HERO */}
        <section className="grid items-center gap-10 pb-10 pt-28 sm:pt-36 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
          <Reveal>
            <h1 className="text-[48px] font-extrabold leading-[0.98] tracking-[-0.03em] sm:text-7xl">
              {profile.name}
            </h1>
            <p className="mt-4 text-xl font-bold sm:text-2xl">
              <span className="grad-text">Performance Marketing</span>
              <span className="text-muted"> | Growth Strategy & AI Automation</span>
            </p>
            {profile.summary.map((para) => (
              <p key={para} className="mt-4 max-w-xl text-base leading-relaxed text-muted">
                {para}
              </p>
            ))}
            <div className="mt-7 flex flex-wrap gap-2.5">
              <a href={profile.cv} download="Phan-Quang-Huy-CV.pdf" target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-2xl bg-fg px-5 py-3.5 text-sm font-bold text-black transition hover:bg-lime">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12m0 0-5-5m5 5 5-5M4 21h16" /></svg>
                Tải CV (PDF)
              </a>
              <a href={profile.zalo} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-2xl border border-[#0068ff]/60 bg-[#0068ff]/15 px-5 py-3.5 text-sm font-bold transition hover:bg-[#0068ff]/30">
                <span className="grid h-5 w-5 place-items-center rounded-md bg-[#0068ff] text-[9px] font-extrabold text-white">Z</span>
                Nhắn Zalo
              </a>
              <a href="#demo" className="group rounded-2xl border border-line bg-white/5 px-5 py-3.5 text-sm font-bold transition hover:border-white/30">
                Dùng thử công cụ <span className="inline-block transition group-hover:translate-x-1">→</span>
              </a>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <HeroDashboard />
          </Reveal>
        </section>

        {/* KPI bento */}
        <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {heroKpis.map((k, i) => (
            <Reveal key={k.label} delay={i * 80}>
              <Glass className="h-full p-5 sm:p-6">
                <p className={`text-[34px] font-extrabold leading-none tracking-tight sm:text-5xl ${i === 2 ? "text-lime" : ""}`}>
                  <CountUp value={k.value} decimals={k.decimals} suffix={k.suffix} />
                </p>
                <p className="mt-3 text-[13px] font-semibold leading-snug sm:text-sm">{k.label}</p>
                <p className="mt-1 text-xs text-muted">{k.note}</p>
              </Glass>
            </Reveal>
          ))}
        </section>

        {/* Dải công cụ chạy */}
        <div className="relative mt-12 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
          <div className="marquee flex w-max gap-3">
            {[...stack, ...stack].map((s, i) => (
              <span key={i} className="chip shrink-0 !px-4 !py-2 text-[13px] text-muted">
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* 01 KẾT QUẢ — bento */}
        <Section id="ket-qua" kicker="Dấu ấn hiệu suất" sub="EdTech · Global Dropshipping · Thời trang trên TikTok Shop.">
          <div className="grid gap-3 md:grid-cols-6">
            {highlights.map((h, i) => (
              <Reveal key={h.metric} delay={i * 60} className={i < 2 ? "md:col-span-3" : "md:col-span-2"}>
                <Glass className="flex h-full flex-col p-6">
                  <p className="label">{h.metric}</p>
                  <p className={`mt-3 font-extrabold tracking-tight ${i < 2 ? "text-3xl sm:text-4xl" : "text-2xl sm:text-[28px]"} ${i === 1 ? "grad-text" : ""}`}>{h.value}</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{h.context}</p>
                </Glass>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* 02 CASE STUDY */}
        <Section id="case-study" kicker="Case study" title="Từng bài toán, từng cách giải." sub="Chọn một dự án để xem bài toán, cách làm và kết quả.">
          <CaseStudies />
        </Section>

        {/* 03 PHƯƠNG PHÁP */}
        <Section id="phuong-phap" kicker="Phương pháp" title="4 trụ cột tăng trưởng, nhân bản được cho mọi mô hình." sub="Lead Generation · B2C App · D2C Ecommerce.">
          <div className="grid gap-3 sm:grid-cols-2">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 80}>
                <Glass className="h-full p-6 sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-brand/30 to-lime/10 text-2xl text-lime">{pillarIcons[i]}</span>
                    <span className="text-5xl font-extrabold text-white/[0.06]">0{i + 1}</span>
                  </div>
                  <h3 className="mt-5 text-xl font-bold">{p.title}</h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{p.body}</p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {p.tags.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </Glass>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* 04 DEMO */}
        <Section id="demo" kicker="Dùng thử" title="Ads Optimizer: công cụ tôi tự xây để vận hành ngân sách." sub="Trợ lý tối ưu quảng cáo Meta & TikTok cho team performance, dùng ngay trong Telegram.">
          <Reveal>
            <DemoSection />
          </Reveal>
        </Section>

        {/* AI CHATBOT */}
        <Section id="chatbot" kicker="Dùng thử" title="AI Chatbot: tư vấn 24/7, báo lead về Telegram." sub="Bot trả lời phụ huynh trên fanpage, xử lý băn khoăn về học phí, mất gốc, học online và xin SĐT. Mỗi hội thoại được đẩy về Telegram, kèm báo cáo 8h sáng và gợi ý marketing.">
          <Reveal className="mb-6 grid grid-cols-3 gap-2 sm:max-w-xl">
            {[["25–30% → 70%", "tỷ lệ thu SĐT"], ["24/7", "trả lời tức thì"], ["-60%", "thời gian research insight"]].map(([v, l]) => (
              <div key={l} className="glass px-3 py-3 sm:px-4">
                <p className="text-base font-extrabold text-lime sm:text-xl">{v}</p>
                <p className="mt-0.5 text-[11.5px] text-muted sm:text-xs">{l}</p>
              </div>
            ))}
          </Reveal>
          <Reveal>
            <ChatbotDemo />
          </Reveal>
        </Section>

        {/* AUTO ADS — SELEEN */}
        <Section id="auto-ads" kicker="Dùng thử" title="Auto Ads: từ video TikTok lên quảng cáo Meta." sub="Job chạy mỗi sáng cho shop thời trang Seleen: lấy video mới, tra giá và tồn kho, ghép khung giá, đăng Facebook Page rồi tạo ad gắn UTM. Video không đạt điều kiện được giữ lại chờ người duyệt.">
          <Reveal>
            <SeleenPipelineDemo />
          </Reveal>
        </Section>

        {/* 05 KINH NGHIỆM */}
        <Section id="kinh-nghiem" kicker="Kinh nghiệm" title={`Thực chiến từ ${profile.since}.`}>
          <ol className="relative space-y-4 pl-6 sm:pl-10">
            <span className="absolute bottom-2 left-[7px] top-2 w-px bg-gradient-to-b from-lime via-brand to-transparent sm:left-[15px]" />
            {experience.map((e, ei) => (
              <li key={e.company} className="relative">
                <span className="absolute -left-[23px] top-7 h-3.5 w-3.5 rounded-full border-2 border-bg bg-lime shadow-[0_0_16px_rgba(212,255,63,0.7)] sm:-left-[31px]" />
                <Reveal delay={ei * 60}>
                  <Glass className="p-6 sm:p-7">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="text-xl font-bold">{e.company}</h3>
                      <span className="chip">{e.period}</span>
                    </div>
                    <p className="mt-1 text-sm text-muted">{e.role}</p>
                    <div className="mt-5 space-y-6">
                      {e.projects.map((p) => (
                        <div key={p.name}>
                          {e.projects.length > 1 && (
                            <p className="text-sm font-bold">
                              {p.name} {p.period && <span className="font-medium text-muted">· {p.period}</span>}
                            </p>
                          )}
                          <ul className="mt-2 space-y-1.5 text-[15px] leading-relaxed text-fg/85">
                            {p.points.map((pt) => (
                              <li key={pt} className="flex gap-2.5">
                                <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-brand" />
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {p.results.map((r) => (
                              <span key={r} className="rounded-full bg-lime/10 px-3 py-1 text-xs font-bold text-lime">
                                {r}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </Glass>
                </Reveal>
              </li>
            ))}
          </ol>
        </Section>

        {/* 06 NĂNG LỰC */}
        <Section id="nang-luc" kicker="Năng lực" title="Bộ công cụ hằng ngày.">
          <div className="grid gap-3 sm:grid-cols-2">
            {skills.map((s, i) => (
              <Reveal key={s.group} delay={i * 60}>
                <Glass className="h-full p-6">
                  <p className="font-bold">{s.group}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {s.items.map((it) => (
                      <span key={it} className="rounded-xl border border-line bg-white/[0.03] px-3 py-1.5 text-[13px] text-fg/85 transition hover:border-brand/60 hover:text-fg">
                        {it}
                      </span>
                    ))}
                  </div>
                </Glass>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* LIÊN HỆ */}
        <section id="lien-he" className="scroll-mt-24 pb-14">
          <Reveal>
            <div className="relative overflow-hidden rounded-[32px] border border-line px-6 py-14 sm:px-14 sm:py-20">
              <div className="absolute inset-0 -z-10 bg-[radial-gradient(600px_300px_at_20%_0%,rgba(91,140,255,0.45),transparent_70%),radial-gradient(500px_300px_at_100%_100%,rgba(212,255,63,0.22),transparent_70%)]" />
              <p className="chip text-lime">Sẵn sàng đồng hành</p>
              <h2 className="mt-5 max-w-3xl text-[34px] font-extrabold leading-[1.08] tracking-tight sm:text-6xl">
                Từ dữ liệu đến chiến lược.
                <br />
                <span className="grad-text">Từ chiến lược đến doanh thu.</span>
              </h2>
              <p className="mt-5 max-w-xl text-muted">Quản trị ngân sách, tối ưu hiệu suất toàn phễu và ứng dụng AI để xây dựng lợi thế tăng trưởng bền vững.</p>
              <div className="mt-8 flex flex-wrap gap-2.5">
                <a href={`mailto:${profile.email}`} className="rounded-2xl bg-lime px-5 py-3.5 text-sm font-bold text-black transition hover:brightness-110">
                  {profile.email}
                </a>
                <a href={`tel:${tel}`} className="rounded-2xl border border-white/20 bg-white/5 px-5 py-3.5 text-sm font-bold transition hover:bg-white/10">
                  {profile.phone}
                </a>
                <a href={profile.zalo} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-2xl border border-[#0068ff]/60 bg-[#0068ff]/15 px-5 py-3.5 text-sm font-bold transition hover:bg-[#0068ff]/30">
                  <span className="grid h-5 w-5 place-items-center rounded-md bg-[#0068ff] text-[9px] font-extrabold text-white">Z</span>
                  Zalo
                </a>
                <a href={profile.cv} download="Phan-Quang-Huy-CV.pdf" target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-white/5 px-5 py-3.5 text-sm font-bold transition hover:bg-white/10">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12m0 0-5-5m5 5 5-5M4 21h16" /></svg>
                  Tải CV
                </a>
              </div>
            </div>
          </Reveal>
          <p className="mt-8 text-center text-xs text-muted">© {profile.name} · Performance Marketing Portfolio</p>
        </section>
      </main>
    </>
  );
}
