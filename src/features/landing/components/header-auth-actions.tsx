"use client";

import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

type HeaderAuthActionsProps = {
  /** Called after a link is clicked, e.g. to close the mobile menu. */
  onNavigate?: () => void;
  className?: string;
  /** Larger, full-width buttons for the mobile menu. */
  stacked?: boolean;
};

/**
 * Log in / Sign up for visitors, Dashboard for signed-in users. Only a UI
 * hint: every protected route and API re-checks the session on the server.
 */
export function HeaderAuthActions({
  onNavigate,
  className,
  stacked = false,
}: HeaderAuthActionsProps) {
  const { data: session, isPending } = authClient.useSession();

  // Render nothing until the session is known so the buttons never flash the
  // wrong state.
  if (isPending) return null;

  const size = stacked ? "lg" : "default";
  const full = stacked ? "w-full" : undefined;

  return (
    <div
      className={cn(
        "flex items-center gap-1",
        stacked && "flex-col items-stretch gap-2",
        className,
      )}
    >
      {session ? (
        <Link
          href="/dashboard"
          onClick={onNavigate}
          className={buttonVariants({ size, className: full })}
        >
          Dashboard
        </Link>
      ) : (
        <>
          <Link
            href="/login"
            onClick={onNavigate}
            className={buttonVariants({
              variant: stacked ? "outline" : "ghost",
              size,
              className: full,
            })}
          >
            Log in
          </Link>
          <Link
            href="/signup"
            onClick={onNavigate}
            className={buttonVariants({ size, className: full })}
          >
            Sign up
          </Link>
        </>
      )}
    </div>
  );
}
