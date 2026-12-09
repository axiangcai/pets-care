import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "尾巴日记 · 宠物洗护与日常护理",
  description: "尾巴日记宠物洗护，给每一只毛孩子温柔、细致的护理。查看洗护服务、参考价格并预约到店。",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}
