import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/lib/store";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "래빗 커뮤니티 🐰",
  description: "당근과 풀, 따뜻한 이야기가 모이는 토끼들의 공간",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>
        <AppProvider>
          <Header />
          <main className="mx-auto max-w-[880px] px-5 py-8">{children}</main>
          <footer className="mx-auto max-w-[880px] px-5 pb-10 pt-4 text-center text-xs text-rabbit-muted">
            🐰 래빗 커뮤니티 · 깡총깡총 따뜻한 공간
          </footer>
        </AppProvider>
      </body>
    </html>
  );
}
