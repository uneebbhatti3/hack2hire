import { type ReactNode, Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";

import { ModeToggle } from "@/components/layout/mode-toggle";
import { Skeleton } from "@/components/ui/skeleton";
import { getSession } from "@/features/auth/server";
import { Logo } from "@/features/landing";

// Signed-in visitors have no business on these pages. This reads the session
// cookie, which is request-time data, so it must sit inside <Suspense>: the
// rest of the layout stays static and shows instantly.
async function RedirectIfSignedIn({ children }: { children: ReactNode }) {
  const session = await getSession();
  if (session) redirect("/");
  return children;
}

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="relative flex min-h-svh flex-col overflow-hidden">
      {/* Soft brand glow, decorative only. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-[26rem] max-w-3xl rounded-full bg-radial from-brand/20 via-brand-2/10 to-transparent blur-3xl"
      />

      <header className="relative flex h-16 items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <Logo className="h-6 sm:h-7" priority />
        </Link>
        <ModeToggle />
      </header>

      <main className="relative flex flex-1 items-center justify-center px-4 py-10">
        <div className="w-full max-w-sm">
          <Suspense fallback={<Skeleton className="h-96 w-full rounded-xl" />}>
            <RedirectIfSignedIn>{children}</RedirectIfSignedIn>
          </Suspense>
        </div>
      </main>
    </div>
  );
}
