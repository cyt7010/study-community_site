"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/lib/store";
import PostForm from "@/components/PostForm";
import { Post } from "@/lib/types";
import { updatePost } from "@/lib/actions";

export default function EditForm({ post }: { post: Post }) {
  const { canEdit, user, ready } = useApp();
  const router = useRouter();

  useEffect(() => {
    if (ready && !user) router.replace("/login");
    else if (ready && !canEdit(post)) router.replace(`/posts/${post.id}`);
  }, [ready, user, canEdit, post, router]);

  if (!ready || !user || !canEdit(post)) return null;

  return (
    <div>
      <h1 className="mb-5 text-2xl font-extrabold text-rabbit-cocoa">
        ✏️ 글 수정
      </h1>
      <PostForm
        initialTitle={post.title}
        initialContent={post.content}
        submitLabel="수정 완료"
        onCancel={() => router.push(`/posts/${post.id}`)}
        onSubmit={async (title, content) => {
          const updated = await updatePost(post.id, title, content);
          if (updated) {
            router.push(`/posts/${post.id}`);
            router.refresh();
          }
        }}
      />
    </div>
  );
}
