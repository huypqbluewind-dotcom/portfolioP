import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/500.css";
import "@fontsource/be-vietnam-pro/600.css";
import "@fontsource/be-vietnam-pro/700.css";
import "@fontsource/be-vietnam-pro/800.css";
import "./globals.css";

// Địa chỉ trang chính thức (Vercel tự cung cấp khi deploy). Ảnh xem trước cần đường dẫn đầy đủ.
const site = process.env.NEXT_PUBLIC_SITE_URL
  ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

const title = "Phan Quang Huy | Performance Marketing Portfolio";
const description =
  "6+ năm Performance Marketing, quản trị 2–2,5 tỷ VNĐ/tháng trên Meta, TikTok, Zalo. Case study Edupia tăng trưởng doanh thu 7,2 lần, TikTok Shop GMV tăng ~18 lần, AI Chatbot nâng tỷ lệ thu SĐT lên 70%.";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title,
  description,
  applicationName: "Phan Quang Huy Portfolio",
  authors: [{ name: "Phan Quang Huy" }],
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "/",
    siteName: "Phan Quang Huy · Portfolio",
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
