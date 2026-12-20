import type { Metadata } from "next";
import { ForgotPasswordForm } from "@/components/password-forms";

export const metadata: Metadata = { title: "Forgot password" };

export default function ForgotPasswordPage() {
  return (
    <>
      <h1 className="text-2xl font-medium text-brand-600">
        Forgot your password?
      </h1>
      <p className="mt-1 mb-6 text-sm text-muted">
        Enter your email and we will send you a link to choose a new one.
      </p>
      <ForgotPasswordForm />
    </>
  );
}
