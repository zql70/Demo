import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "恒拓二手工程机械 | 挖机 装载机 压路机现货销售",
  description:
    "主营二手挖掘机、装载机、压路机、叉车等工程设备，支持现场试机、视频看车、手续核验与全国物流发车。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
