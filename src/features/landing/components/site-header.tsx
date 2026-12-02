"use client";

import { useState } from "react";
import Link from "next/link";
import { MenuIcon } from "lucide-react";
import {
  MotionConfig,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";

import { ModeToggle } from "@/components/layout/mode-toggle";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

import { NAV_LINKS } from "../constants";
import { HeaderAuthActions } from "./header-auth-actions";
import { Logo } from "./logo";

/** Scroll distance before the header may hide, so it never hides at the top. */
const HIDE_AFTER_PX = 80;
/** Ignore tiny scroll jitter (trackpads, mobile bounce). */
const MIN_DELTA_PX = 4;

export function SiteHeader() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (current) => {
    const previous = scrollY.getPrevious() ?? 0;
    const delta = current - previous;

    setScrolled(current > 8);

    if (current <= HIDE_AFTER_PX) {
      setHidden(false);
    } else if (delta > MIN_DELTA_PX) {
      setHidden(true);
    } else if (delta < -MIN_DELTA_PX) {
      setHidden(false);
    }
  });

  const isHidden = hidden && !menuOpen;

  return (
    // "user" turns the slide into an instant jump for prefers-reduced-motion.
    <MotionConfig reducedMotion="user">
      <motion.header
        initial={false}
        animate={{ y: isHidden ? "-100%" : "0%" }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        // Keyboard users tabbing into a hidden header must be able to see it.
        onFocusCapture={() => setHidden(false)}
        className={cn(
          "fixed inset-x-0 top-0 z-40 border-b transition-colors duration-200",
          scrolled
            ? "border-border bg-background/80 backdrop-blur-md"
            : "border-transparent bg-transparent",
        )}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            className="flex items-center rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <Logo priority className="h-6 sm:h-7" />
          </Link>

          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  {/* A plain <a> styled as a button keeps link semantics;
                      Base UI's Button would announce it as role="button". */}
                  <a
                    href={link.href}
                    className={buttonVariants({ variant: "ghost" })}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1">
            <ModeToggle />
            <HeaderAuthActions className="ml-1 hidden md:flex" />

            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    className="md:hidden"
                    aria-label="Open menu"
                  />
                }
              >
                <MenuIcon />
              </SheetTrigger>
              <SheetContent side="right" className="w-72">
                <SheetHeader>
                  <SheetTitle>
                    <Logo className="h-6" />
                  </SheetTitle>
                </SheetHeader>
                <nav aria-label="Mobile">
                  <ul className="flex flex-col gap-1 px-2">
                    {NAV_LINKS.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          onClick={() => setMenuOpen(false)}
                          className={buttonVariants({
                            variant: "ghost",
                            size: "lg",
                            className: "w-full justify-start text-base",
                          })}
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
                <HeaderAuthActions
                  stacked
                  onNavigate={() => setMenuOpen(false)}
                  className="mt-2 px-4"
                />
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </motion.header>
    </MotionConfig>
  );
}
