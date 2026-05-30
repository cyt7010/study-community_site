"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "@/lib/store";

export default function Header() {
  const { user, logout, ready } = useApp();
  const router = useRouter();

  return (
    <header className="sticky top-0 z-20 border-b border-rabbit-border bg-rabbit-cream/80 backdrop-blur">
      <div className="mx-auto flex max-w-[880px] items-center justify-between px-5 py-3">
        <Link href="/" className="flex items-center gap-2 text-xl font-extrabold text-rabbit-cocoa">
          <span className="text-2xl">🐰</span>
          <span>래빗 커뮤니티</span>
        </Link>

        <nav className="flex items-center gap-2">
          {ready && user ? (
            <>
              {user.role === "admin" && (
                <Link href="/admin" className="btn-ghost">
                  👑 관리자
                </Link>
              )}
              <Link href="/posts/new" className="btn-primary">
                ✏️ 글쓰기
              </Link>
              <div className="flex items-center gap-2 rounded-full border border-rabbit-border bg-white px-3 py-1.5">
                <span className="text-lg">{user.avatar ?? "🐰"}</span>
                <span className="text-sm font-semibold text-rabbit-cocoa">
                  {user.name}
                </span>
              </div>
              <button
                className="btn-ghost"
                onClick={() => {
                  logout();
                  router.push("/");
                  router.refresh();
                }}
              >
                로그아웃
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="btn-ghost">
                로그인
              </Link>
              <Link href="/signup" className="btn-primary">
                회원가입
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
