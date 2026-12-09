"use client";

import { useEffect, useRef, useState } from "react";

function useInView<T extends Element>(threshold = 0.15) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") return setInView(true);
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, inView };
}

export function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className={`reveal ${inView ? "in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/** Thẻ kính có ánh sáng đi theo con trỏ */
export function Glass({ children, className = "", as: Tag = "div" }: { children: React.ReactNode; className?: string; as?: "div" | "li" }) {
  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <Tag onMouseMove={onMove} className={`glass spot ${className}`}>
      {children}
    </Tag>
  );
}

export function Section({ id, kicker, title, sub, children }: { id: string; kicker: string; title?: string; sub?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 py-16 sm:py-24">
      <Reveal className="mb-10 max-w-3xl">
        <span className="chip text-lime">
          <span className="h-1.5 w-1.5 rounded-full bg-lime" />
          {kicker}
        </span>
        {title && <h2 className="mt-4 text-[32px] font-extrabold leading-[1.08] tracking-tight sm:text-5xl">{title}</h2>}
        {sub && <p className="mt-3 text-base text-muted sm:text-lg">{sub}</p>}
      </Reveal>
      {children}
    </section>
  );
}

export function CountUp({ value, decimals = 0, suffix = "", duration = 1600 }: { value: number; decimals?: number; suffix?: string; duration?: number }) {
  const [n, setN] = useState(0);
  const { ref, inView } = useInView<HTMLSpanElement>(0.3);
  useEffect(() => {
    if (!inView) return;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      setN(value * (1 - Math.pow(1 - p, 4)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, duration]);
  return (
    <span ref={ref}>
      {n.toLocaleString("vi-VN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}

export const fmtVnd = (v: number) => {
  if (Math.abs(v) >= 1e9) return (v / 1e9).toLocaleString("vi-VN", { maximumFractionDigits: 2 }) + " tỷ";
  if (Math.abs(v) >= 1e6) return (v / 1e6).toLocaleString("vi-VN", { maximumFractionDigits: 1 }) + " tr";
  return Math.round(v).toLocaleString("vi-VN") + "đ";
};
export const fmtMoney = (v: number, unit: string) =>
  unit === "USD" ? "$" + Math.round(v).toLocaleString("en-US") : fmtVnd(v);
