"use client";
import { useActionState } from "react";
import { loginAction } from "../actions";

export default function LoginForm() {
  const [state, action, pending] = useActionState(loginAction, undefined);
  return (
    <form action={action} className="mt-6 space-y-4">
      <label htmlFor="pw" className="block text-[14px] font-semibold">비밀번호</label>
      <input id="pw" name="password" type="password" required autoComplete="current-password" className="h-12 w-full border border-line px-4 outline-none focus:border-charcoal" />
      {state?.error && <p role="alert" className="text-[14px] text-red">{state.error}</p>}
      <button disabled={pending} className="h-12 w-full bg-charcoal font-semibold text-white hover:bg-black disabled:opacity-60">{pending ? "확인 중…" : "로그인"}</button>
    </form>
  );
}
