import Link from "next/link";
import { getPost } from "@/lib/actions";
import EditForm from "@/components/EditForm";

export default async function EditPostPage({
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

  return <EditForm post={post} />;
}
