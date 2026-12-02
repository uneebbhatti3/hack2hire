"use client";

import { useRouter } from "next/navigation";

import { useMutation } from "@tanstack/react-query";

import { toast } from "@/components/ui/toast";

import {
  friendlyAuthMessage,
  isEmailNotVerified,
  resendVerificationCode,
  signIn,
  signUp,
  verifyEmail,
} from "../api";

// TanStack Query mutations for the auth forms. Components read `isPending`
// and `error` from these instead of keeping their own request state.

/** Where to go once signed in. There is no dashboard yet. */
const AFTER_SIGN_IN_PATH = "/";

function verifyEmailPath(email: string) {
  return `/verify-email?email=${encodeURIComponent(email)}`;
}

export function useSignUp() {
  const router = useRouter();
  return useMutation({
    mutationFn: signUp,
    // Better Auth has emailed the 6-digit code; ask for it.
    onSuccess: (_data, variables) => {
      toast.add({
        type: "success",
        title: "Account created",
        description: "We emailed you a 6-digit code to verify your address.",
      });
      router.push(verifyEmailPath(variables.email));
    },
    onError: (error) => {
      toast.add({
        type: "error",
        title: "Could not create your account",
        description: friendlyAuthMessage(error),
      });
    },
  });
}

export function useSignIn() {
  const router = useRouter();
  return useMutation({
    mutationFn: signIn,
    onSuccess: () => {
      toast.add({
        type: "success",
        title: "Welcome back",
        description: "You are now logged in.",
      });
      router.push(AFTER_SIGN_IN_PATH);
      // Re-render server components that read the session.
      router.refresh();
    },
    onError: (error, variables) => {
      // Correct password but unverified email: Better Auth has just sent a
      // new code, so continue on the verification page.
      if (isEmailNotVerified(error)) {
        toast.add({
          type: "info",
          title: "Verify your email",
          description: "We sent a new 6-digit code to your inbox.",
        });
        router.push(verifyEmailPath(variables.email));
        return;
      }
      toast.add({
        type: "error",
        title: "Could not log you in",
        description: friendlyAuthMessage(error),
      });
    },
  });
}

export function useVerifyEmail() {
  const router = useRouter();
  return useMutation({
    mutationFn: verifyEmail,
    // A correct code also signs the user in.
    onSuccess: () => {
      router.push(AFTER_SIGN_IN_PATH);
      router.refresh();
    },
  });
}

export function useResendCode() {
  return useMutation({ mutationFn: resendVerificationCode });
}
