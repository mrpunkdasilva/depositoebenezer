"use client";

import { useActionState, useEffect, useState } from "react";
import { loginAction, signupAction, type AuthState } from "@/app/(auth)/login/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const initialState: AuthState = {};

type Mode = "login" | "signup";

function EyeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function EyeOffIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M10.58 10.58A3 3 0 0 0 12 15a3 3 0 0 0 2.42-4.42" />
      <path d="M9.88 5.09A10.43 10.43 0 0 1 12 5c6.5 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
      <path d="M6.61 6.61A13.52 13.52 0 0 0 2 12s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
      <line x1="2" y1="2" x2="22" y2="22" />
    </svg>
  );
}

function Field({
  id,
  name,
  label,
  type = "text",
  autoComplete = "off",
  minLength,
  placeholder,
}: {
  id: string;
  name: string;
  label: string;
  type?: string;
  autoComplete?: string;
  minLength?: number;
  placeholder?: string;
}) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";
  const inputType = isPassword ? (show ? "text" : "password") : type;

  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} className="text-xs font-bold uppercase tracking-wide text-stone-500">
        {label}
      </Label>
      <div className={isPassword ? "relative" : undefined}>
        <Input
          id={id}
          name={name}
          type={inputType}
          required
          minLength={minLength}
          placeholder={placeholder}
          autoComplete={autoComplete}
          autoCorrect="off"
          autoCapitalize={type === "email" ? "none" : undefined}
          spellCheck={false}
          className={cn(
            "h-11 rounded-xl border-sand-300 bg-sand-50/60 text-[15px] shadow-sm transition placeholder:text-stone-400 hover:border-sand-300 hover:bg-white focus-visible:border-brand-700/40 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-brand-700/10",
            isPassword && "pr-11",
          )}
        />
        {isPassword ? (
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            aria-label={show ? "Ocultar senha" : "Mostrar senha"}
            aria-pressed={show}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-stone-400 transition hover:bg-sand-100 hover:text-brand-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700/30"
          >
            {show ? <EyeOffIcon className="h-4.5 w-4.5" /> : <EyeIcon className="h-4.5 w-4.5" />}
          </button>
        ) : null}
      </div>
    </div>
  );
}

export function LoginForm({ nextPath }: { nextPath: string }) {
  const [mode, setMode] = useState<Mode>("login");
  const [loginState, login, loginPending] = useActionState(loginAction, initialState);
  const [signupState, signup, signupPending] = useActionState(signupAction, initialState);

  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash === "#criar-conta") {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- sync initial tab with URL hash
      setMode("signup");
    }
  }, []);

  return (
    <div>
      <div
        className="grid grid-cols-2 rounded-2xl border border-sand-200 bg-sand-100/70 p-1 text-sm font-bold"
        role="tablist"
        aria-label="Acesso"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === "login"}
          onClick={() => setMode("login")}
          className={cn(
            "rounded-xl px-3 py-2.5 text-center transition-all",
            mode === "login"
              ? "bg-white text-brand-950 shadow-sm ring-1 ring-black/5"
              : "text-stone-500 hover:text-brand-900",
          )}
        >
          Entrar
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "signup"}
          onClick={() => setMode("signup")}
          className={cn(
            "rounded-xl px-3 py-2.5 text-center transition-all",
            mode === "signup"
              ? "bg-white text-brand-950 shadow-sm ring-1 ring-black/5"
              : "text-stone-500 hover:text-brand-900",
          )}
        >
          Criar conta
        </button>
      </div>

      {mode === "login" ? (
        <form action={login} autoComplete="off" className="mt-6 space-y-4">
          <input type="hidden" name="next" value={nextPath} />
          <Field id="login-email" name="email" label="E-mail" type="email" autoComplete="username" placeholder="seu@email.com" />
          <Field
            id="login-password"
            name="password"
            label="Senha"
            type="password"
            autoComplete="current-password"
            placeholder="Sua senha"
          />
          {loginState.error ? (
            <p
              className="flex items-start gap-2 rounded-xl border border-red-200/80 bg-red-50 px-3 py-2.5 text-sm font-medium text-red-700"
              role="alert"
              aria-live="polite"
            >
              <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-red-200 text-[10px] font-black text-red-700">!</span>
              {loginState.error}
            </p>
          ) : null}
          <Button
            type="submit"
            size="lg"
            disabled={loginPending}
            className="h-11 w-full rounded-xl bg-brand-800 text-sm font-bold text-white shadow-sm transition hover:bg-brand-700 disabled:opacity-70"
          >
            {loginPending ? "Entrando..." : "Entrar na minha conta"}
          </Button>
          <p className="pt-1 text-center text-xs text-stone-500">
            Não tem conta?{" "}
            <button
              type="button"
              onClick={() => setMode("signup")}
              className="font-semibold text-brand-700 underline decoration-brand-300 underline-offset-2 transition hover:text-brand-900"
            >
              Criar agora
            </button>
          </p>
        </form>
      ) : (
        <form action={signup} autoComplete="off" className="mt-6 space-y-4">
          <input type="hidden" name="next" value={nextPath || "/conta"} />
          <Field id="signup-name" name="name" label="Nome" autoComplete="name" minLength={2} placeholder="Seu nome" />
          <Field id="signup-email" name="email" label="E-mail" type="email" autoComplete="email" placeholder="seu@email.com" />
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              id="signup-password"
              name="password"
              label="Senha"
              type="password"
              autoComplete="new-password"
              minLength={8}
              placeholder="Mín. 8 caracteres"
            />
            <Field
              id="signup-confirm"
              name="confirm"
              label="Confirmar senha"
              type="password"
              autoComplete="new-password"
              minLength={8}
              placeholder="Repita a senha"
            />
          </div>
          <p className="-mt-1 text-[11px] text-stone-500">Use pelo menos 8 caracteres para sua senha.</p>
          {signupState.error ? (
            <p
              className="flex items-start gap-2 rounded-xl border border-red-200/80 bg-red-50 px-3 py-2.5 text-sm font-medium text-red-700"
              role="alert"
              aria-live="polite"
            >
              <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-red-200 text-[10px] font-black text-red-700">!</span>
              {signupState.error}
            </p>
          ) : null}
          <Button
            type="submit"
            size="lg"
            disabled={signupPending}
            className="h-11 w-full rounded-xl bg-brand-800 text-sm font-bold text-white shadow-sm transition hover:bg-brand-700 disabled:opacity-70"
          >
            {signupPending ? "Criando conta..." : "Criar minha conta"}
          </Button>
          <p className="pt-1 text-center text-xs text-stone-500">
            Já tem conta?{" "}
            <button
              type="button"
              onClick={() => setMode("login")}
              className="font-semibold text-brand-700 underline decoration-brand-300 underline-offset-2 transition hover:text-brand-900"
            >
              Entrar
            </button>
          </p>
        </form>
      )}
    </div>
  );
}
