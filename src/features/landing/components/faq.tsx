import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

// Only answers backed by confirmed information. Key facts also appear in
// the journey and "Before you join" sections, outside this accordion.
const FAQS = [
  {
    question: "Does every team member need an account?",
    answer:
      "Yes. Each member creates their own account, verify their email and complete a profile.",
  },
  {
    question: "Can I be on more than one team in an event?",
    answer: "No. You can be on only one team in each event.",
  },
  {
    question: "Who submits the project?",
    answer: "The team leader submits it before the deadline.",
  },
  {
    question: "When do we see the problem statement?",
    answer: "When the event starts. It stays hidden until then.",
  },
  {
    question: "Does every event include hiring?",
    answer:
      "No. Some events may include companies that may invite students who opted in to interview. Nothing is guaranteed.",
  },
] as const;

export function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="w-full scroll-mt-16 border-t px-6 py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-20">
        <h2
          id="faq-heading"
          className="font-mono text-3xl font-bold tracking-tight uppercase sm:text-4xl"
        >
          Questions
        </h2>
        <Accordion>
          {FAQS.map((faq) => (
            <AccordionItem key={faq.question} value={faq.question}>
              <AccordionTrigger className="text-base">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
