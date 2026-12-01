import { ArrowDown } from "lucide-react";

import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";
import { InteractiveGridPattern } from "@/components/ui/interactive-grid-pattern";
import { RainbowButton } from "@/components/ui/rainbow-button";
import {
  AnimatedSpan,
  Terminal,
  TypingAnimation,
} from "@/components/ui/terminal";
import { cn } from "@/lib/utils";

// The participant journey (PRD FR-1 to FR-19), told as a terminal run.
const RUN = [
  "Account created",
  "Email verified",
  "Profile complete",
  "Team formed · 3 of 3 ready",
  "Problem statement unlocked",
  "Project submitted before the deadline",
  "Scored by the judges",
  "Results published",
];

export function Hero() {
  return (
    <section className="relative flex min-h-svh w-full items-center overflow-hidden px-6 pt-16">
      {/* Soft brand glow behind the heading; decorative only. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-24 mx-auto h-120 max-w-4xl rounded-full bg-radial from-brand/25 via-brand-2/10 to-transparent blur-3xl"
      />

      <InteractiveGridPattern
        width={48}
        height={48}
        squares={[40, 30]}
        aria-hidden="true"
        className={cn(
          "inset-0 h-full w-full border-none",
          "mask-[radial-gradient(65%_55%_at_50%_35%,white,transparent)]",
        )}
        squaresClassName="stroke-foreground/10 hover:fill-brand/15"
      />

      {/* pointer-events-none lets the grid react to the cursor under the text. */}
      <div className="pointer-events-none relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center py-16 text-center">
        {/* Magic UI's AnimatedGradientText pattern: the emoji and divider sit
            beside the gradient text (inside it they would turn transparent),
            and a masked span draws the animated gradient border. */}
        <div className="relative flex w-fit items-center rounded-full bg-card/60 px-4 py-1.5 shadow-[inset_0_-8px_10px_color-mix(in_oklch,var(--brand-2)_12%,transparent)] backdrop-blur-sm">
          <span
            aria-hidden="true"
            className="absolute inset-0 block h-full w-full animate-gradient rounded-[inherit] bg-linear-to-r from-brand/60 via-brand-2/60 to-brand/60 bg-size-[300%_100%] p-px motion-reduce:animate-none"
            style={{
              WebkitMask:
                "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              WebkitMaskComposite: "destination-out",
              mask: "linear-gradient(#fff 0 0) content-box exclude, linear-gradient(#fff 0 0)",
            }}
          />
          <span aria-hidden="true">🎉</span>
          <span
            aria-hidden="true"
            className="mx-2 h-4 w-px shrink-0 bg-border"
          />
          <AnimatedGradientText
            colorFrom="var(--brand)"
            colorTo="var(--brand-2)"
            className="font-mono text-xs font-bold tracking-widest uppercase motion-reduce:animate-none sm:text-sm"
          >
            Run by UMT ACM
          </AnimatedGradientText>
        </div>
        <h1 className="mt-6 font-mono text-4xl leading-[1.05] font-bold tracking-tight text-balance uppercase sm:text-6xl lg:text-7xl">
          The UMT ACM hackathon platform
        </h1>
        <p className="mt-6 max-w-2xl text-base text-pretty text-muted-foreground sm:text-lg">
          Form your team, submit your project before the deadline and follow the
          results. Every UMT ACM hackathon, in one place.
        </p>

        <RainbowButton
          asChild
          size="lg"
          className="pointer-events-auto mt-8 rounded-full motion-reduce:animate-none motion-reduce:before:animate-none"
        >
          <a href="#how-it-works">
            See how it works
            <ArrowDown aria-hidden="true" />
          </a>
        </RainbowButton>

        {/* Decorative replay of the journey section, so hidden from screen readers. */}
        <div aria-hidden="true" className="mt-14 w-full max-w-2xl">
          <Terminal className="max-w-none bg-card/80 text-left shadow-2xl shadow-brand/10 backdrop-blur-sm">
            <TypingAnimation className="text-muted-foreground">
              {"$ hackathon --with-my-team"}
            </TypingAnimation>
            {RUN.map((line) => (
              <AnimatedSpan key={line} className="text-foreground">
                <span>
                  <span className="text-brand">✔</span> {line}
                </span>
              </AnimatedSpan>
            ))}
            <TypingAnimation className="text-brand-2">
              {"Good luck, hackers."}
            </TypingAnimation>
          </Terminal>
        </div>
      </div>
    </section>
  );
}
