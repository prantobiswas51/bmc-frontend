"use client";

import Link from "next/link";
import { useActionState } from "react";
import { forgotPassword, resetPassword } from "@/lib/actions";
import { input, label } from "./styles";
import { FormError, SubmitButton } from "./ui";

export function ForgotPasswordForm() {
  const [state, action] = useActionState(forgotPassword, null);
  if (state?.ok) {
    return (
      <div className="space-y-4">
        <p className="rounded-xl bg-brand-50 px-3 py-2 text-sm text-brand-800">
          If {state.values?.email} has an account, we sent a link to reset the
          password. It works once and expires in 1 hour.
        </p>
        <Link href="/login" className="text-sm text-brand-700 hover:underline">
          Back to log in
        </Link>
      </div>
    );
  }
  return (
    <form action={action} className="space-y-4">
      <label className={label}>
        <span>Email</span>
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          defaultValue={state?.values?.email}
          className={input}
        />
      </label>
      <FormError state={state} />
      <div className="flex items-center justify-between gap-4 pt-2">
        <SubmitButton>Send reset link</SubmitButton>
        <Link href="/login" className="text-sm text-brand-700 hover:underline">
          Back to log in
        </Link>
      </div>
    </form>
  );
}

export function ResetPasswordForm({ token }: { token: string }) {
  const [state, action] = useActionState(resetPassword, null);
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="token" value={token} />
      <label className={label}>
        <span>New password</span>
        <input
          name="password"
          type="password"
          required
          minLength={8}
          maxLength={128}
          autoComplete="new-password"
          className={input}
        />
      </label>
      <label className={label}>
        <span>Repeat new password</span>
        <input
          name="confirm"
          type="password"
          required
          minLength={8}
          maxLength={128}
          autoComplete="new-password"
          className={input}
        />
      </label>
      <FormError state={state} />
      <div className="pt-2">
        <SubmitButton>Change password</SubmitButton>
      </div>
    </form>
  );
}
