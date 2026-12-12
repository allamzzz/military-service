import type { Metadata, Viewport } from "next";
import { Amiri, Barlow_Condensed, Noto_Sans_Arabic } from "next/font/google";
import "./globals.css";

const figures = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-figures",
});

const arabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "600", "700"],
  variable: "--font-arabic",
});

const story = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-story",
});

export const metadata: Metadata = {
  title: "١ يونيو ٢٠٢٧",
  description:
    "عدّاد ليوم ما تخلّص الخدمة. يوم ما أخلّص الخدمة. والحياة اللي بعدها.",
};

export const viewport: Viewport = {
  themeColor: "#e6dcc8",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${figures.variable} ${arabic.variable} ${story.variable} h-full`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
