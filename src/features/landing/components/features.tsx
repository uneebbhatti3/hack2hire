import {
  BriefcaseBusinessIcon,
  CheckIcon,
  FileCheckIcon,
  GavelIcon,
  ShieldCheckIcon,
  TrophyIcon,
  UsersIcon,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { BentoCard, BentoGrid } from "@/components/ui/bento-grid";
import { cn } from "@/lib/utils";

/** Fades a card's decorative background out towards the text. */
const FADE =
  "pointer-events-none absolute inset-x-0 top-0 p-5 [mask-image:linear-gradient(to_bottom,white_45%,transparent)]";

// All names below are fictional sample data (no real people or teams).
const MEMBERS = [
  { name: "Ayesha", role: "Leader", status: "Ready", ready: true },
  { name: "Bilal", role: "Member", status: "Profile incomplete", ready: false },
  {
    name: "Invited teammate",
    role: "Invited",
    status: "Pending",
    ready: false,
  },
] as const;

function TeamBackground() {
  return (
    <div className={FADE}>
      <ul className="ml-auto max-w-md divide-y rounded-lg border bg-background/60 transition-transform duration-300 group-hover:-translate-y-1">
        {MEMBERS.map((m) => (
          <li
            key={m.name}
            className="flex items-center justify-between gap-2 px-4 py-2.5"
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{m.name}</p>
              <p className="text-xs text-muted-foreground">{m.role}</p>
            </div>
            <Badge variant={m.ready ? "default" : "outline"}>{m.status}</Badge>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SubmitBackground() {
  return (
    <div className={FADE}>
      <div className="rounded-lg border bg-background/60 p-4 transition-transform duration-300 group-hover:-translate-y-1">
        <p className="font-mono text-xs text-muted-foreground uppercase">
          Submission
        </p>
        <p className="mt-2 text-sm font-medium">Project links</p>
        <p className="text-sm font-medium">Description</p>
        <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-brand">
          <CheckIcon className="size-4" /> Submitted by the team leader
        </p>
      </div>
    </div>
  );
}

function JudgingBackground() {
  return (
    <div className={cn(FADE, "space-y-3 pt-8")}>
      {[82, 64, 91].map((width) => (
        <div key={width} className="h-2.5 rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-linear-to-r from-brand to-brand-2 transition-all duration-500 group-hover:opacity-80"
            style={{ width: `${width}%` }}
          />
        </div>
      ))}
    </div>
  );
}

function ResultsBackground() {
  return (
    <div className={FADE}>
      <ol className="ml-auto max-w-md space-y-2">
        {["Team A", "Team B", "Team C"].map((team, i) => (
          <li
            key={team}
            className={cn(
              "flex items-center gap-3 rounded-lg border bg-background/60 px-4 py-2.5 transition-transform duration-300",
              i === 0 && "border-brand/50 group-hover:-translate-y-1",
            )}
          >
            <span className="font-mono text-sm font-bold text-brand">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="text-sm font-medium">{team}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function PrivacyBackground() {
  return (
    <div className={cn(FADE, "flex flex-wrap gap-2")}>
      {["Name", "University"].map((field) => (
        <Badge key={field} variant="outline" className="gap-1">
          <CheckIcon className="text-brand" /> {field}
        </Badge>
      ))}
      <Badge variant="outline" className="text-muted-foreground line-through">
        Email
      </Badge>
      <p className="w-full pt-1 font-mono text-xs text-muted-foreground uppercase">
        What a judge sees
      </p>
    </div>
  );
}

function HiringBackground() {
  return (
    <div
      className={cn(
        FADE,
        "h-40 bg-radial-[at_70%_20%] from-brand/25 via-brand-2/10 to-transparent transition-opacity duration-300 group-hover:opacity-80",
      )}
    />
  );
}

const CARDS = [
  {
    Icon: UsersIcon,
    name: "Form your team",
    description:
      "Lead a team and invite teammates by email. See who is ready and what is missing before you submit.",
    href: "#how-it-works",
    cta: "See the journey",
    className: "col-span-3 md:col-span-1 lg:col-span-2",
    background: <TeamBackground />,
  },
  {
    Icon: FileCheckIcon,
    name: "One submission per team",
    description:
      "The team leader submits before the deadline. Everyone on the team can see it.",
    className: "col-span-3 md:col-span-1",
    background: <SubmitBackground />,
  },
  {
    Icon: GavelIcon,
    name: "Judged on criteria",
    description:
      "Judges invited by the organizers score each project against the event's criteria.",
    className: "col-span-3 md:col-span-1",
    background: <JudgingBackground />,
  },
  {
    Icon: TrophyIcon,
    name: "Results in one place",
    description: "The organizers publish the results when judging is complete.",
    className: "col-span-3 md:col-span-1 lg:col-span-2",
    background: <ResultsBackground />,
  },
  {
    Icon: ShieldCheckIcon,
    name: "Your details stay private",
    description:
      "Teammates and organizers see your name, email and profile. Judges see your name and university, never your email.",
    href: "#before-you-join",
    cta: "Who sees what",
    className: "col-span-3 md:col-span-1 lg:col-span-2",
    background: <PrivacyBackground />,
  },
  {
    Icon: BriefcaseBusinessIcon,
    name: "Hiring, in some events",
    description:
      "Some events may include companies that may invite students who opted in to interview. Nothing is guaranteed.",
    href: "#faq",
    cta: "Read the FAQ",
    className: "col-span-3 md:col-span-1",
    background: <HiringBackground />,
  },
];

export function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="w-full scroll-mt-16 border-t px-6 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs tracking-widest text-brand uppercase">
          On the platform
        </p>
        <h2
          id="features-heading"
          className="mt-3 font-mono text-3xl font-bold tracking-tight uppercase sm:text-4xl"
        >
          Every hackathon, one place
        </h2>
        <p className="mt-4 max-w-xl text-muted-foreground">
          Teams, submissions, judging and results for every UMT ACM hackathon.
        </p>

        <BentoGrid className="mt-12 md:grid-cols-2 lg:grid-cols-3">
          {CARDS.map((card) => (
            <BentoCard key={card.name} {...card} />
          ))}
        </BentoGrid>
      </div>
    </section>
  );
}
