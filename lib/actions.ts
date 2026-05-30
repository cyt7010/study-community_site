"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "./prisma";
import { hashPassword } from "./password";
import { auth } from "@/auth";
import { Post, Role, User } from "./types";

function toUser(u: {
  id: string;
  name: string;
  email: string;
  avatar: string | null;
  role: string;
}): User {
  return {
    id: u.id,
    name: u.name,
    email: u.email,
    avatar: u.avatar ?? undefined,
    role: u.role as Role,
  };
}

type PostRow = {
  id: string;
  title: string;
  content: string;
  authorId: string;
  createdAt: Date;
  updatedAt: Date;
  author: { name: string; avatar: string | null };
};

function toPost(p: PostRow): Post {
  return {
    id: p.id,
    title: p.title,
    content: p.content,
    authorId: p.authorId,
    authorName: p.author.name,
    authorAvatar: p.author.avatar ?? undefined,
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
  };
}

const withAuthor = { author: { select: { name: true, avatar: true } } } as const;

// ----- Posts -----

export async function getPosts(): Promise<Post[]> {
  const rows = await prisma.post.findMany({
    orderBy: { createdAt: "desc" },
    include: withAuthor,
  });
  return rows.map(toPost);
}

export async function getPost(id: string): Promise<Post | null> {
  const row = await prisma.post.findUnique({ where: { id }, include: withAuthor });
  return row ? toPost(row) : null;
}

export async function createPost(
  title: string,
  content: string
): Promise<Post | null> {
  const session = await auth();
  if (!session?.user?.id) return null;

  const t = title.trim();
  const c = content.trim();
  if (!t || !c) return null;

  const row = await prisma.post.create({
    data: { title: t, content: c, authorId: session.user.id },
    include: withAuthor,
  });
  revalidatePath("/");
  return toPost(row);
}

export async function updatePost(
  id: string,
  title: string,
  content: string
): Promise<Post | null> {
  const session = await auth();
  if (!session?.user?.id) return null;
  const { id: userId, role } = session.user;

  const t = title.trim();
  const c = content.trim();
  if (!t || !c) return null;

  const existing = await prisma.post.findUnique({ where: { id } });
  if (!existing) return null;
  if (role !== "admin" && existing.authorId !== userId) return null;

  const row = await prisma.post.update({
    where: { id },
    data: { title: t, content: c },
    include: withAuthor,
  });
  revalidatePath("/");
  revalidatePath(`/posts/${id}`);
  return toPost(row);
}

export async function deletePost(id: string): Promise<boolean> {
  const session = await auth();
  if (!session?.user?.id) return false;
  const { id: userId, role } = session.user;

  const existing = await prisma.post.findUnique({ where: { id } });
  if (!existing) return false;
  if (role !== "admin" && existing.authorId !== userId) return false;

  await prisma.post.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/admin");
  return true;
}

// ----- Auth -----
// 로그인은 Auth.js(signIn)가 담당. 여기서는 회원가입(계정 생성)만 처리한다.
// 가입 후 클라이언트가 signIn("credentials", ...)로 세션을 만든다.

export async function signup(
  name: string,
  email: string,
  password: string
): Promise<User | null> {
  const n = name.trim();
  const e = email.trim().toLowerCase();
  if (!n || !e || !password) return null;

  // 이미 가입된 이메일이면 가입 불가
  const existing = await prisma.user.findUnique({ where: { email: e } });
  if (existing) return null;

  const u = await prisma.user.create({
    data: { name: n, email: e, password: hashPassword(password), avatar: "🐰", role: "user" },
  });
  return toUser(u);
}
