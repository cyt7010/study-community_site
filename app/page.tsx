import PostCard from "@/components/PostCard";
import HeroButtons from "@/components/HeroButtons";
import WriteButton from "@/components/WriteButton";
import { getPosts } from "@/lib/actions";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const posts = await getPosts();

  return (
    <div>
      <section className="card mb-8 overflow-hidden p-8 text-center">
        <div className="mb-2 text-5xl">🐰🥕</div>
        <h1 className="mb-2 text-2xl font-extrabold text-rabbit-cocoa">
          래빗 커뮤니티에 오신 걸 환영해요!
        </h1>
        <p className="text-rabbit-body">
          당근과 풀, 그리고 따뜻한 이야기가 모이는 토끼들의 공간이에요.
        </p>
        <HeroButtons />
      </section>

      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-bold text-rabbit-cocoa">
          🍀 최근 이야기 ({posts.length})
        </h2>
        <WriteButton />
      </div>

      {posts.length === 0 ? (
        <div className="card p-10 text-center text-rabbit-muted">
          아직 글이 없어요. 첫 이야기를 남겨보세요! 🥕
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
