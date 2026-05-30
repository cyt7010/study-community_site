"use client";

import Link from "next/link";
import { Post } from "@/lib/types";
import { timeAgo } from "@/lib/format";

export default function PostCard({ post }: { post: Post }) {
  const preview = post.content.replace(/\n/g, " ").slice(0, 90);
  return (
    <Link
      href={`/posts/${post.id}`}
      className="card block p-5 transition-all hover:-translate-y-0.5 hover:shadow-soft-lg"
    >
      <h2 className="mb-1.5 text-lg font-bold text-rabbit-cocoa">{post.title}</h2>
      <p className="mb-3 text-sm text-rabbit-body">
        {preview}
        {post.content.length > 90 ? "…" : ""}
      </p>
      <div className="flex items-center gap-2 text-xs text-rabbit-muted">
        <span className="text-base">{post.authorAvatar ?? "🐰"}</span>
        <span className="font-semibold text-rabbit-body">{post.authorName}</span>
        <span>·</span>
        <span>{timeAgo(post.createdAt)}</span>
      </div>
    </Link>
  );
}
