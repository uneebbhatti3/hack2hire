import type { Metadata } from "next";

import { SignupForm } from "@/features/auth";

export const metadata: Metadata = { title: "Sign up" };

export default function SignupPage() {
  return (
    <>
      <h1 className="sr-only">Create an account</h1>
      <SignupForm />
    </>
  );
}
