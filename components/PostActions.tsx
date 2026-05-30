"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "@/lib/store";
import { Post } from "@/lib/types";
import { deletePost } from "@/lib/actions";

export default function PostActions({ post }: { post: Post }) {
  const { canEdit, user } = useApp();
  const router = useRouter();

  if (!canEdit(post) || !user) return null;

  const handleDelete = async () => {
    if (!confirm("정말 이 글을 삭제할까요? 🥲")) return;
    const ok = await deletePost(post.id);
    if (ok) {
      router.push("/");
      router.refresh();
    }
  };

  return (
    <div className="mt-7 flex justify-end gap-2 border-t border-rabbit-border pt-5">
      <Link href={`/posts/${post.id}/edit`} className="btn-secondary">
        ✏️ 수정
      </Link>
      <button onClick={handleDelete} className="btn-danger">
        🗑️ 삭제
      </button>
    </div>
  );
}
