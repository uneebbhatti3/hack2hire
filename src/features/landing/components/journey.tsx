import { Badge } from "@/components/ui/badge";

type Step = {
  title: string;
  who: string;
  body?: string;
  split?: { label: string; body: string }[];
};

// Participant journey (PRD FR-1, FR-2, FR-5, FR-8, FR-9, FR-12, FR-15–FR-19).
// Do not describe D6 (submission edits) here.
const STEPS: Step[] = [
  {
    title: "Create your account",
    who: "Everyone",
    body: "Create your own account. Every team member needs one.",
  },
  {
    title: "Verify your email",
    who: "Everyone",
    body: "Open the link we email you to confirm the address is yours.",
  },
  {
    title: "Complete your profile",
    who: "Everyone",
    body: "Complete your own profile before joining a team.",
  },
  {
    title: "Form your team",
    who: "Leader and members",
    split: [
      {
        label: "If you lead the team",
        body: "Create a team for the event, become its leader and invite teammates by email.",
      },
      {
        label: "If you are invited",
        body: "Accept the invitation sent to your email, signed in with that same address.",
      },
    ],
  },
  {
    title: "Build your project",
    who: "Your team",
    body: "The event's problem statement opens when the event starts.",
  },
  {
    title: "Submit before the deadline",
    who: "Team leader",
    body: "The team leader submits the project before the deadline. Everyone on the team can see it.",
  },
  {
    title: "Judging",
    who: "Judges",
    body: "Judges invited by the organizers score each project against the event's criteria.",
  },
  {
    title: "Results",
    who: "Organizers",
    body: "The organizers publish the results when judging is complete.",
  },
];

export function Journey() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="w-full scroll-mt-16 border-t px-6 py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-20">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <p className="font-mono text-xs tracking-widest text-primary uppercase">
            The participant journey
          </p>
          <h2
            id="how-it-works-heading"
            className="mt-3 font-mono text-3xl font-bold tracking-tight uppercase sm:text-4xl"
          >
            From account to results
          </h2>
          <p className="mt-4 max-w-md text-muted-foreground">
            What you and your team do in every event, step by step.
          </p>
          <p className="mt-6 max-w-md border-l-2 pl-4 text-sm text-muted-foreground">
            Judges join by invitation from the organizers. You can&apos;t sign
            up as a judge.
          </p>
        </div>

        <ol className="relative">
          {/* The connecting line behind the step markers. */}
          <span
            aria-hidden="true"
            className="absolute top-4 bottom-4 left-4 w-px -translate-x-1/2 bg-gradient-to-b from-primary/50 via-border to-border"
          />
          {STEPS.map((step, index) => (
            <li key={step.title} className="relative pb-10 pl-14 last:pb-0">
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 flex size-8 items-center justify-center rounded-full border border-primary/40 bg-background font-mono text-xs font-bold text-primary"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1">
                <h3 className="text-lg font-semibold">{step.title}</h3>
                <Badge
                  variant="outline"
                  className="font-mono text-[0.7rem] uppercase"
                >
                  {step.who}
                </Badge>
              </div>
              {step.body && (
                <p className="mt-2 max-w-prose text-muted-foreground">
                  {step.body}
                </p>
              )}
              {step.split && (
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {step.split.map((part) => (
                    <div
                      key={part.label}
                      className="rounded-lg border bg-muted/40 p-4"
                    >
                      <p className="font-mono text-xs font-bold tracking-wide uppercase">
                        {part.label}
                      </p>
                      <p className="mt-2 text-sm text-muted-foreground">
                        {part.body}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
