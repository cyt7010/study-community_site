"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "@/lib/store";
import GoogleButton from "@/components/GoogleButton";

export default function SignupPage() {
  const { loginWithGoogle, signup } = useApp();
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || password.length < 4) return;
    const ok = await signup(name.trim(), email.trim(), password);
    if (ok) {
      router.push("/");
      router.refresh();
    } else {
      setError("이미 가입된 이메일이에요. 로그인하거나 다른 이메일을 써보세요!");
    }
  };

  return (
    <div className="mx-auto max-w-md">
      <div className="card p-8">
        <div className="mb-6 text-center">
          <div className="mb-2 text-4xl">🐰🥕</div>
          <h1 className="text-2xl font-extrabold text-rabbit-cocoa">회원가입</h1>
          <p className="mt-1 text-sm text-rabbit-muted">
            토끼 가족이 되어주세요!
          </p>
        </div>

        <GoogleButton
          label="구글로 가입하기"
          onClick={() => loginWithGoogle()}
        />

        <div className="my-6 flex items-center gap-3 text-xs text-rabbit-muted">
          <div className="h-px flex-1 bg-rabbit-border" />
          또는 이메일로 가입
          <div className="h-px flex-1 bg-rabbit-border" />
        </div>

        <form onSubmit={handleSignup} className="flex flex-col gap-3">
          <input
            className="input"
            placeholder="닉네임"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            className="input"
            type="email"
            placeholder="이메일"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
            }}
          />
          <input
            className="input"
            type="password"
            placeholder="비밀번호 (4자 이상)"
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
            disabled={!name.trim() || !email.trim() || password.length < 4}
          >
            가입하기
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-rabbit-muted">
          이미 회원이신가요?{" "}
          <Link href="/login" className="font-semibold text-rabbit-coral">
            로그인
          </Link>
        </p>
      </div>
    </div>
  );
}
