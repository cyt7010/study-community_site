import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import Credentials from "next-auth/providers/credentials";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/prisma";
import { verifyPassword } from "@/lib/password";

export const { handlers, signIn, signOut, auth } = NextAuth({
  adapter: PrismaAdapter(prisma),
  // Credentials(비밀번호) provider는 DB 세션을 못 쓰므로 JWT 전략 필수
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
  },
  providers: [
    Google({
      // 같은 이메일의 이메일가입 계정이 있어도 구글 로그인으로 자동 연결
      // (학습용 편의 설정 — 운영에서는 보안상 신중히 결정)
      allowDangerousEmailAccountLinking: true,
    }),
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const email = String(credentials?.email ?? "").trim().toLowerCase();
        const password = String(credentials?.password ?? "");
        if (!email || !password) return null;

        const user = await prisma.user.findUnique({ where: { email } });
        // 비밀번호 미설정(구글 전용) 계정은 이메일 로그인 불가
        if (!user || !user.password) return null;
        if (!verifyPassword(password, user.password)) return null;

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          image: user.image ?? undefined,
        };
      },
    }),
  ],
  callbacks: {
    // 로그인 시점에 토큰에 우리 커스텀 필드(id/role/avatar)를 심는다
    async jwt({ token, user }) {
      if (user?.id) {
        const dbUser = await prisma.user.findUnique({ where: { id: user.id } });
        if (dbUser) {
          token.id = dbUser.id;
          token.role = dbUser.role;
          token.avatar = dbUser.avatar ?? "🐰";
          token.name = dbUser.name;
        }
      }
      return token;
    },
    // 클라이언트로 노출되는 session.user에 매핑
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = (token.role as string) ?? "user";
        session.user.avatar = (token.avatar as string) ?? "🐰";
        if (token.name) session.user.name = token.name as string;
      }
      return session;
    },
  },
});
