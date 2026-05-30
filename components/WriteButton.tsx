"use client";

import Link from "next/link";
import { useApp } from "@/lib/store";

export default function WriteButton() {
  const { user, ready } = useApp();
  if (!ready || !user) return null;

  return (
    <Link href="/posts/new" className="btn-primary">
      ✏️ 글쓰기
    </Link>
  );
}
