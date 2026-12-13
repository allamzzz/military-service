import type { Metadata, Viewport } from "next";
import { Noto_Sans_Arabic } from "next/font/google";
import "./globals.css";

const arabic = Noto_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700"],
  variable: "--font-arabic",
});

export const metadata: Metadata = {
  title: "لسه في الشدة",
  description: "لسه في الشدة. بس خلاص قربت أطلع. عدّاد بتوقيت القاهرة لحد ١ يونيو ٢٠٢٧.",
};

export const viewport: Viewport = {
  themeColor: "#d4c4b0",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ar" dir="rtl" className={`${arabic.variable} h-full`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
