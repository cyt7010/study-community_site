"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "@/lib/store";
import { timeAgo } from "@/lib/format";
import { Post } from "@/lib/types";
import { deletePost } from "@/lib/actions";

export default function AdminDashboard({ posts }: { posts: Post[] }) {
  const { user, ready } = useApp();
  const router = useRouter();
  const [list, setList] = useState(posts);

  useEffect(() => setList(posts), [posts]);

  useEffect(() => {
    if (ready && (!user || user.role !== "admin")) router.replace("/");
  }, [ready, user, router]);

  if (!ready || !user || user.role !== "admin") return null;

  const authors = Array.from(new Set(list.map((p) => p.authorName)));

  const handleDelete = async (post: Post) => {
    if (!confirm(`"${post.title}" 글을 삭제할까요?`)) return;
    const ok = await deletePost(post.id);
    if (ok) {
      setList((prev) => prev.filter((p) => p.id !== post.id));
      router.refresh();
    }
  };

  return (
    <div>
      <div className="mb-6 flex items-center gap-2">
        <span className="text-3xl">👑</span>
        <h1 className="text-2xl font-extrabold text-rabbit-cocoa">
          관리자 대시보드
        </h1>
      </div>

      <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
        <div className="card p-5 text-center">
          <div className="text-3xl font-extrabold text-rabbit-coral">
            {list.length}
          </div>
          <div className="text-sm text-rabbit-muted">전체 게시글</div>
        </div>
        <div className="card p-5 text-center">
          <div className="text-3xl font-extrabold text-rabbit-coral">
            {authors.length}
          </div>
          <div className="text-sm text-rabbit-muted">작성자 수</div>
        </div>
        <div className="card p-5 text-center">
          <div className="text-3xl font-extrabold text-rabbit-coral">🥕</div>
          <div className="text-sm text-rabbit-muted">모두 건강해요</div>
        </div>
      </div>

      <h2 className="mb-3 text-lg font-bold text-rabbit-cocoa">게시글 관리</h2>
      <div className="card divide-y divide-rabbit-border overflow-hidden">
        {list.length === 0 && (
          <div className="p-6 text-center text-rabbit-muted">
            게시글이 없습니다.
          </div>
        )}
        {list.map((post) => (
          <div
            key={post.id}
            className="flex items-center justify-between gap-3 p-4"
          >
            <div className="min-w-0">
              <Link
                href={`/posts/${post.id}`}
                className="block truncate font-semibold text-rabbit-cocoa hover:text-rabbit-coral"
              >
                {post.title}
              </Link>
              <div className="text-xs text-rabbit-muted">
                {post.authorAvatar} {post.authorName} · {timeAgo(post.createdAt)}
              </div>
            </div>
            <button
              className="btn-danger shrink-0"
              onClick={() => handleDelete(post)}
            >
              삭제
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
