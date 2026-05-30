"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/lib/store";
import PostForm from "@/components/PostForm";
import { createPost } from "@/lib/actions";

export default function NewPostPage() {
  const { user, ready } = useApp();
  const router = useRouter();

  useEffect(() => {
    if (ready && !user) router.replace("/login");
  }, [ready, user, router]);

  if (!ready || !user) return null;

  return (
    <div>
      <h1 className="mb-5 text-2xl font-extrabold text-rabbit-cocoa">
        ✏️ 새 글 쓰기
      </h1>
      <PostForm
        submitLabel="등록하기"
        onCancel={() => router.back()}
        onSubmit={async (title, content) => {
          const post = await createPost(title, content);
          if (post) {
            router.push(`/posts/${post.id}`);
            router.refresh();
          }
        }}
      />
    </div>
  );
}
