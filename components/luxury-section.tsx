import { ReactNode } from "react";

import { cn } from "@/lib/utils";

type LuxurySectionProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
};

export function LuxurySection({
  id,
  eyebrow,
  title,
  description,
  children,
  className
}: LuxurySectionProps) {
  return (
    <section id={id} className={cn("px-6 py-20 sm:px-8 lg:px-12", className)}>
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-3xl">
          {eyebrow ? (
            <p className="text-xs uppercase tracking-[0.4em] text-accent-soft">
              {eyebrow}
            </p>
          ) : null}
          <h2 className="mt-4 font-serif text-4xl leading-tight text-foreground sm:text-5xl">
            {title}
          </h2>
          {description ? (
            <p className="mt-5 text-base leading-8 text-muted sm:text-lg">
              {description}
            </p>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  );
}
