import { getPosts } from "@/lib/actions";
import AdminDashboard from "@/components/AdminDashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const posts = await getPosts();
  return <AdminDashboard posts={posts} />;
}
