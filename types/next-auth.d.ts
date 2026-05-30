import { DefaultSession } from "next-auth";

// session.user / JWT 토큰에 우리 커스텀 필드를 추가하기 위한 타입 보강
declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: string;
      avatar: string;
    } & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role: string;
    avatar: string;
  }
}
