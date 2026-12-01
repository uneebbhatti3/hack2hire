import { CheckIcon } from "lucide-react";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

// Facts from PRD FR-2, FR-10 and the privacy rules in AUTH_AND_SECURITY.md.
// Do not list exact profile fields, costs or what public results show.
const REQUIREMENTS = [
  "Every team member needs their own account, with a verified email and a completed profile.",
  "Who can take part depends on the event. Each event sets its own eligibility.",
  "Team size depends on the event.",
  "You can be on only one team in each event.",
] as const;

const VISIBILITY = [
  { who: "Your teammates", sees: "Your name, email and profile" },
  { who: "Organizers", sees: "Your name, email and profile" },
  { who: "Judges", sees: "Your name and university, but not your email" },
] as const;

export function BeforeYouJoin() {
  return (
    <section
      id="before-you-join"
      aria-labelledby="before-you-join-heading"
      className="w-full scroll-mt-16 border-t bg-muted/40 px-6 py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2
            id="before-you-join-heading"
            className="font-mono text-3xl font-bold tracking-tight uppercase sm:text-4xl"
          >
            Before you join
          </h2>
          <ul className="mt-8 space-y-4">
            {REQUIREMENTS.map((item) => (
              <li key={item} className="flex gap-3">
                <CheckIcon
                  aria-hidden="true"
                  className="mt-1 size-4 shrink-0"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-mono text-sm font-bold tracking-widest uppercase">
            Who sees your information
          </h3>
          <div className="mt-6 rounded-lg border bg-background">
            <Table>
              <TableCaption className="sr-only">
                Who sees your information
              </TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-4">Who</TableHead>
                  <TableHead>What they see</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {VISIBILITY.map((row) => (
                  <TableRow key={row.who}>
                    <TableCell className="pl-4 font-medium">
                      {row.who}
                    </TableCell>
                    <TableCell className="whitespace-normal text-muted-foreground">
                      {row.sees}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </section>
  );
}
