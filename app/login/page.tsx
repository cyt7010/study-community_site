"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "@/lib/store";
import GoogleButton from "@/components/GoogleButton";

export default function LoginPage() {
  const { loginWithGoogle, loginWithEmail } = useApp();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (await loginWithEmail(email.trim(), password)) {
      router.push("/");
      router.refresh();
    } else {
      setError("이메일 또는 비밀번호가 올바르지 않아요. 회원가입하거나 구글 로그인을 써보세요!");
    }
  };

  return (
    <div className="mx-auto max-w-md">
      <div className="card p-8">
        <div className="mb-6 text-center">
          <div className="mb-2 text-4xl">🐰</div>
          <h1 className="text-2xl font-extrabold text-rabbit-cocoa">로그인</h1>
          <p className="mt-1 text-sm text-rabbit-muted">
            다시 오신 걸 환영해요!
          </p>
        </div>

        <GoogleButton
          label="구글로 로그인"
          onClick={() => loginWithGoogle()}
        />

        <div className="my-6 flex items-center gap-3 text-xs text-rabbit-muted">
          <div className="h-px flex-1 bg-rabbit-border" />
          또는
          <div className="h-px flex-1 bg-rabbit-border" />
        </div>

        <form onSubmit={handleEmailLogin} className="flex flex-col gap-3">
          <input
            className="input"
            type="email"
            placeholder="이메일 (예: carrot@rabbit.community)"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
            }}
          />
          <input
            className="input"
            type="password"
            placeholder="비밀번호"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError("");
            }}
          />
          {error && <p className="text-xs text-rabbit-rose">{error}</p>}
          <button
            type="submit"
            className="btn-primary w-full"
            disabled={!email.trim() || !password}
          >
            이메일로 로그인
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-rabbit-muted">
          아직 회원이 아니신가요?{" "}
          <Link href="/signup" className="font-semibold text-rabbit-coral">
            회원가입
          </Link>
        </p>
      </div>
    </div>
  );
}
