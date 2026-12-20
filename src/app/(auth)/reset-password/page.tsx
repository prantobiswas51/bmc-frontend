import type { Metadata } from "next";
import Link from "next/link";
import { ResetPasswordForm } from "@/components/password-forms";

export const metadata: Metadata = { title: "Reset password" };

export default async function ResetPasswordPage({
  searchParams,
}: PageProps<"/reset-password">) {
  const { token } = await searchParams;
  const value = typeof token === "string" ? token : "";
  return (
    <>
      <h1 className="text-2xl font-medium text-brand-600">
        Choose a new password
      </h1>
      {value ? (
        <>
          <p className="mt-1 mb-6 text-sm text-muted">
            You will be signed out of every device after the change.
          </p>
          <ResetPasswordForm token={value} />
        </>
      ) : (
        <p className="mt-4 text-sm text-muted">
          This link is incomplete.{" "}
          <Link
            href="/forgot-password"
            className="text-brand-700 hover:underline"
          >
            Ask for a new one
          </Link>
          .
        </p>
      )}
    </>
  );
}
