import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";

import { emailSchema, VerifyEmailForm } from "@/features/auth";

export const metadata: Metadata = { title: "Verify your email" };

async function VerifyEmailContent({
  searchParams,
}: Pick<PageProps<"/verify-email">, "searchParams">) {
  const { email } = await searchParams;

  // Without a valid address there is nothing to verify: start from sign-up.
  const parsed = emailSchema.safeParse(typeof email === "string" ? email : "");
  if (!parsed.success) redirect("/signup");

  return <VerifyEmailForm email={parsed.data} />;
}

export default function VerifyEmailPage({
  searchParams,
}: PageProps<"/verify-email">) {
  return (
    <>
      <h1 className="sr-only">Verify your email</h1>
      <Suspense fallback={null}>
        <VerifyEmailContent searchParams={searchParams} />
      </Suspense>
    </>
  );
}
