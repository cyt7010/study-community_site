"use client";

import Link from "next/link";
import { useApp } from "@/lib/store";

export default function HeroButtons() {
  const { user, ready } = useApp();
  if (!ready || user) return null;

  return (
    <div className="mt-5 flex justify-center gap-3">
      <Link href="/signup" className="btn-primary">
        지금 시작하기
      </Link>
      <Link href="/login" className="btn-secondary">
        로그인
      </Link>
    </div>
  );
}
