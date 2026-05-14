import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI办公急救工具箱",
  description: "面向老师、事业编、白领的 AI 办公轻工具合集。"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
