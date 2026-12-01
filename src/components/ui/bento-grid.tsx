import { type ComponentPropsWithoutRef, type ReactNode } from "react";
import { ArrowRightIcon } from "@radix-ui/react-icons";

import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

// Magic UI bento grid, adapted: theme tokens instead of fixed neutrals, a
// plain <a> for the call to action (Base UI's Button would announce it as
// role="button"), and an optional link for cards that only inform.

interface BentoGridProps extends ComponentPropsWithoutRef<"div"> {
  children: ReactNode;
  className?: string;
}

interface BentoCardProps extends ComponentPropsWithoutRef<"div"> {
  name: string;
  className: string;
  background: ReactNode;
  Icon: React.ElementType;
  description: string;
  href?: string;
  cta?: string;
}

const BentoGrid = ({ children, className, ...props }: BentoGridProps) => {
  return (
    <div
      className={cn(
        "grid w-full auto-rows-[22rem] grid-cols-3 gap-4",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
};

function BentoCta({ href, cta }: { href: string; cta: string }) {
  return (
    <a
      href={href}
      className={buttonVariants({
        variant: "link",
        size: "sm",
        className: "pointer-events-auto p-0",
      })}
    >
      {cta}
      <ArrowRightIcon
        aria-hidden="true"
        className="ms-2 h-4 w-4 rtl:rotate-180"
      />
    </a>
  );
}

const BentoCard = ({
  name,
  className,
  background,
  Icon,
  description,
  href,
  cta,
  ...props
}: BentoCardProps) => {
  const link = href && cta ? { href, cta } : null;

  return (
    <div
      className={cn(
        "group relative col-span-3 flex flex-col justify-between overflow-hidden rounded-xl border bg-card shadow-sm",
        "transform-gpu dark:shadow-none dark:[box-shadow:0_-20px_80px_-20px_color-mix(in_oklch,var(--brand)_25%,transparent)_inset]",
        className,
      )}
      {...props}
    >
      <div aria-hidden="true">{background}</div>
      <div className="p-5">
        <div
          className={cn(
            "pointer-events-none z-10 flex transform-gpu flex-col gap-1 transition-all duration-300",
            link &&
              "lg:group-focus-within:-translate-y-10 lg:group-hover:-translate-y-10",
          )}
        >
          <Icon
            aria-hidden="true"
            className="h-10 w-10 origin-left transform-gpu text-brand transition-all duration-300 ease-in-out group-hover:scale-75"
          />
          <h3 className="mt-2 text-xl font-semibold text-card-foreground">
            {name}
          </h3>
          <p className="max-w-lg text-muted-foreground">{description}</p>
        </div>

        {link && (
          <div className="mt-2 flex w-full flex-row items-center lg:hidden">
            <BentoCta {...link} />
          </div>
        )}
      </div>

      {link && (
        <div className="pointer-events-none absolute bottom-0 hidden w-full translate-y-10 transform-gpu flex-row items-center p-5 opacity-0 transition-all duration-300 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 lg:flex">
          <BentoCta {...link} />
        </div>
      )}

      <div className="pointer-events-none absolute inset-0 transform-gpu transition-all duration-300 group-hover:bg-foreground/[0.03]" />
    </div>
  );
};

export { BentoCard, BentoGrid };
