import type { Metadata } from "next";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/500.css";
import "@fontsource/be-vietnam-pro/600.css";
import "@fontsource/be-vietnam-pro/700.css";
import "@fontsource/be-vietnam-pro/800.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Phan Quang Huy — Performance Marketing Portfolio",
  description:
    "Performance Marketing | Growth Strategy & AI Automation. 6+ năm thực chiến, quản trị 2–2,5 tỷ VNĐ/tháng trên Meta, TikTok, Zalo.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
