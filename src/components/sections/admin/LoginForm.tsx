"use client";

import { useActionState, useState } from "react";
import { LuEye, LuEyeOff } from "react-icons/lu";
import { login, type LoginState } from "@/app/admin/actions";

const slideLeft =
  "animate-slide-from-left [--slide-x:40px] motion-reduce:animate-none";
const delay = (ms: number) => ({ animationDelay: `${ms}ms` });

const inputClass =
  "w-full rounded-full bg-black/30 px-5 py-3 text-sm text-white outline-none ring-1 ring-white/15 transition placeholder:text-white/40 focus:ring-white/50";

export function LoginForm() {
  const [state, formAction, pending] = useActionState<LoginState, FormData>(
    login,
    undefined,
  );
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="w-full max-w-xs">
      <h1 className={`text-2xl font-semibold text-white ${slideLeft}`} style={delay(300)}>
        Masuk
      </h1>
      <p className={`mt-1 text-xs text-white/60 ${slideLeft}`} style={delay(400)}>
        Lanjutkan untuk mengakses panel admin
      </p>

      <form action={formAction} className="mt-8 space-y-5">
        <div className={slideLeft} style={delay(500)}>
          <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-white">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="username"
            defaultValue={state?.email}
            placeholder="Masukkan email Anda"
            className={inputClass}
          />
        </div>

        <div className={slideLeft} style={delay(600)}>
          <label htmlFor="password" className="mb-1.5 block text-xs font-medium text-white">
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              required
              autoComplete="current-password"
              placeholder="Masukkan password Anda"
              className={`${inputClass} pr-12`}
            />
            <button
              type="button"
              aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 transition hover:text-white"
            >
              {showPassword ? <LuEyeOff /> : <LuEye />}
            </button>
          </div>
        </div>

        {state?.error && (
          <p role="alert" className="text-xs text-red-300">
            {state.error}
          </p>
        )}

        <div className={slideLeft} style={delay(700)}>
          <button
            type="submit"
            disabled={pending}
            className="w-full rounded-full bg-black py-3 text-sm font-medium text-white ring-1 ring-white/10 transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {pending ? "Memproses…" : "Masuk"}
          </button>
        </div>
      </form>
    </div>
  );
}