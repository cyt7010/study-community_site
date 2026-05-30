"use client";

import { SessionProvider, useSession, signIn, signOut } from "next-auth/react";
import { useCallback, useMemo } from "react";
import { Post, Role, User } from "./types";
import * as actions from "./actions";

// 세션을 앱 전체에 제공 (layout에서 사용)
export function AppProvider({ children }: { children: React.ReactNode }) {
  return <SessionProvider>{children}</SessionProvider>;
}

interface AuthState {
  user: User | null;
  ready: boolean;
  loginWithGoogle: () => Promise<void>;
  loginWithEmail: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  canEdit: (post: Post) => boolean;
}

export function useApp(): AuthState {
  const { data: session, status } = useSession();

  const user: User | null = session?.user
    ? {
        id: session.user.id,
        name: session.user.name ?? "토끼",
        email: session.user.email ?? "",
        avatar: session.user.avatar ?? "🐰",
        role: (session.user.role as Role) ?? "user",
      }
    : null;

  const ready = status !== "loading";

  // 구글 로그인 — 구글 동의 화면으로 전체 페이지 리디렉션
  const loginWithGoogle = useCallback(async () => {
    await signIn("google", { callbackUrl: "/" });
  }, []);

  // 이메일/비밀번호 로그인 — 페이지 이동 없이 결과만 받음
  const loginWithEmail = useCallback(
    async (email: string, password: string) => {
      const res = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });
      return !!res && !res.error;
    },
    []
  );

  // 회원가입 — DB에 계정 생성 후 곧바로 로그인
  const signup = useCallback(
    async (name: string, email: string, password: string) => {
      const created = await actions.signup(name, email, password);
      if (!created) return false;
      const res = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });
      return !!res && !res.error;
    },
    []
  );

  const logout = useCallback(() => {
    signOut({ callbackUrl: "/" });
  }, []);

  const canEdit = useCallback(
    (post: Post) =>
      !!user && (user.role === "admin" || user.id === post.authorId),
    [user]
  );

  return useMemo<AuthState>(
    () => ({
      user,
      ready,
      loginWithGoogle,
      loginWithEmail,
      signup,
      logout,
      canEdit,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [session, status]
  );
}
