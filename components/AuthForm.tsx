"use client";
// The login and register form. Client Component because of useActionState (errors + pending).

import Link from "next/link";
import { useActionState } from "react";
import type { FormState } from "@/lib/form-state";
import FormField, { inputClass } from "./FormField";

interface AuthFormProps {
  mode: "login" | "register";
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  callbackUrl?: string;
}

export default function AuthForm({ mode, action, callbackUrl }: AuthFormProps) {
  const [state, formAction, pending] = useActionState(action, {});
  const errors = state.fieldErrors ?? {};
  const isLogin = mode === "login";

  return (
    <form action={formAction} className="space-y-5 rounded-2xl border border-edge bg-panel p-6" noValidate>
      {callbackUrl && <input type="hidden" name="callbackUrl" value={callbackUrl} />}
      {state.error && (
        <p className="rounded-xl border border-red-400/40 bg-red-500/10 p-3 text-sm text-red-300" role="alert">
          {state.error}
        </p>
      )}

      {!isLogin && (
        <FormField label="Name" htmlFor="name" error={errors.name}>
          <input id="name" name="name" autoComplete="name" defaultValue={state.values?.name} className={inputClass} />
        </FormField>
      )}
      <FormField label="Email" htmlFor="email" error={errors.email}>
        <input id="email" name="email" type="email" autoComplete="email" defaultValue={state.values?.email} className={inputClass} />
      </FormField>
      <FormField label="Password" htmlFor="password" error={errors.password}>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete={isLogin ? "current-password" : "new-password"}
          className={inputClass}
        />
      </FormField>

      <button
        disabled={pending}
        className="w-full rounded-xl bg-accent px-4 py-2.5 text-sm font-bold text-espresso hover:bg-accent-deep disabled:opacity-60"
      >
        {pending ? "Please wait..." : isLogin ? "Log in" : "Create account"}
      </button>

      <p className="text-center text-sm text-soft">
        {isLogin ? "New here? " : "Already have an account? "}
        <Link href={isLogin ? "/register" : "/login"} className="font-semibold text-accent hover:underline">
          {isLogin ? "Create an account" : "Log in"}
        </Link>
      </p>
    </form>
  );
}
