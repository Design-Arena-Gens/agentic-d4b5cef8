import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

export const metadata: Metadata = {
  title: "NebulaVision | 点亮企业未来的智能官网",
  description:
    "NebulaVision 提供前沿数字化和智能化解决方案，助力企业打造超凡客户体验，快速实现增长。"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" className="scroll-smooth">
      <body className={`${inter.variable} font-sans bg-slate-950 text-slate-100`}>
        {children}
      </body>
    </html>
  );
}
