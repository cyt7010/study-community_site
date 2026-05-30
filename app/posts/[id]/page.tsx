import Link from "next/link";
import { getPost } from "@/lib/actions";
import { timeAgo } from "@/lib/format";
import PostActions from "@/components/PostActions";

export const dynamic = "force-dynamic";

export default async function PostDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const post = await getPost(params.id);

  if (!post) {
    return (
      <div className="card p-10 text-center">
        <div className="mb-3 text-4xl">🥕</div>
        <p className="mb-4 text-rabbit-body">앗, 이 글을 찾을 수 없어요.</p>
        <Link href="/" className="btn-primary">
          홈으로
        </Link>
      </div>
    );
  }

  return (
    <article>
      <Link
        href="/"
        className="mb-4 inline-block text-sm text-rabbit-muted hover:text-rabbit-coral"
      >
        ← 목록으로
      </Link>

      <div className="card p-7">
        <h1 className="mb-3 text-2xl font-extrabold text-rabbit-cocoa">
          {post.title}
        </h1>
        <div className="mb-5 flex items-center gap-2 border-b border-rabbit-border pb-5 text-sm text-rabbit-muted">
          <span className="text-lg">{post.authorAvatar ?? "🐰"}</span>
          <span className="font-semibold text-rabbit-body">
            {post.authorName}
          </span>
          <span>·</span>
          <span>{timeAgo(post.createdAt)}</span>
          {post.updatedAt !== post.createdAt && <span>(수정됨)</span>}
        </div>

        <div className="whitespace-pre-wrap text-[15px] leading-relaxed text-rabbit-body">
          {post.content}
        </div>

        <PostActions post={post} />
      </div>
    </article>
  );
}
