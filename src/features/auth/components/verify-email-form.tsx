"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import { REGEXP_ONLY_DIGITS } from "input-otp";
import { CheckCircle2Icon, CircleAlertIcon } from "lucide-react";

import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldDescription, FieldGroup } from "@/components/ui/field";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";

import { friendlyAuthMessage } from "../api";
import { useResendCode, useVerifyEmail } from "../hooks/use-auth-mutations";
import { OTP_LENGTH } from "../schemas/auth-schemas";

/** Matches the server's limit of 3 code requests per minute. */
const RESEND_COOLDOWN_SECONDS = 60;

// Large, easy-to-read slots. On phones they share the card width equally
// (even at 320px); from `sm` up they are a fixed, roomy size.
const GROUP_CLASS = "min-w-0 flex-1 sm:flex-none";
const SLOT_CLASS =
  "h-12 min-w-0 flex-1 text-xl font-semibold first:rounded-l-lg last:rounded-r-lg sm:h-14 sm:w-12 sm:flex-none sm:text-2xl";

export function VerifyEmailForm({ email }: { email: string }) {
  const verify = useVerifyEmail();
  const resend = useResendCode();
  const [code, setCode] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  // A code was just sent, so start the countdown straight away.
  const [secondsLeft, setSecondsLeft] = useState(RESEND_COOLDOWN_SECONDS);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  const busy = verify.isPending || verify.isSuccess;

  // The input is disabled while a code is being checked, and a disabled input
  // drops focus. Give it back as soon as it is usable again, so after a wrong
  // code the user can simply type the next one.
  useEffect(() => {
    if (!busy) inputRef.current?.focus();
  }, [busy]);

  function submit(otp: string) {
    verify.mutate({ email, otp }, { onError: () => setCode("") });
  }

  function requestNewCode() {
    resend.mutate(
      { email },
      {
        onSuccess: () => {
          setSecondsLeft(RESEND_COOLDOWN_SECONDS);
          setCode("");
          verify.reset();
          // The Resend button had focus; the next thing to do is type.
          inputRef.current?.focus();
        },
      },
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Check your email</CardTitle>
        <CardDescription>
          We sent a {OTP_LENGTH}-digit code to
          <strong className="block break-words text-foreground">{email}</strong>
          It expires in 5 minutes.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          {verify.isError && (
            <Alert variant="destructive" role="alert">
              <CircleAlertIcon aria-hidden="true" />
              <AlertDescription>
                {friendlyAuthMessage(verify.error)}
              </AlertDescription>
            </Alert>
          )}
          {resend.isError && (
            <Alert variant="destructive" role="alert">
              <CircleAlertIcon aria-hidden="true" />
              <AlertDescription>
                {friendlyAuthMessage(resend.error)}
              </AlertDescription>
            </Alert>
          )}
          {resend.isSuccess && !verify.isError && (
            <Alert role="status">
              <CheckCircle2Icon aria-hidden="true" />
              <AlertDescription>A new code is on its way.</AlertDescription>
            </Alert>
          )}

          <Field>
            <InputOTP
              ref={inputRef}
              maxLength={OTP_LENGTH}
              pattern={REGEXP_ONLY_DIGITS}
              inputMode="numeric"
              autoComplete="one-time-code"
              aria-label={`${OTP_LENGTH}-digit verification code`}
              autoFocus
              value={code}
              onChange={(next) => {
                setCode(next);
                // Typing again clears the red "wrong code" state.
                if (verify.isError) verify.reset();
              }}
              onComplete={submit}
              disabled={busy}
              // Field makes its children full width, so centre inside the box.
              containerClassName="w-full justify-center gap-2"
            >
              <InputOTPGroup className={GROUP_CLASS}>
                {[0, 1, 2].map((index) => (
                  <InputOTPSlot
                    key={index}
                    index={index}
                    aria-invalid={verify.isError}
                    className={SLOT_CLASS}
                  />
                ))}
              </InputOTPGroup>
              <InputOTPSeparator />
              <InputOTPGroup className={GROUP_CLASS}>
                {[3, 4, 5].map((index) => (
                  <InputOTPSlot
                    key={index}
                    index={index}
                    aria-invalid={verify.isError}
                    className={SLOT_CLASS}
                  />
                ))}
              </InputOTPGroup>
            </InputOTP>
          </Field>

          <Field>
            <Button
              type="button"
              disabled={busy || code.length !== OTP_LENGTH}
              onClick={() => submit(code)}
            >
              {busy ? "Verifying…" : "Verify email"}
            </Button>
            <Button
              type="button"
              variant="outline"
              disabled={secondsLeft > 0 || resend.isPending || busy}
              onClick={requestNewCode}
            >
              {secondsLeft > 0
                ? `Resend code in ${secondsLeft}s`
                : resend.isPending
                  ? "Sending…"
                  : "Resend code"}
            </Button>
            <FieldDescription className="text-center">
              Wrong address? <Link href="/signup">Start again</Link>
            </FieldDescription>
          </Field>
        </FieldGroup>
      </CardContent>
    </Card>
  );
}
