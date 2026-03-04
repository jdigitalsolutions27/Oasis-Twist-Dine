import { cn } from "@/lib/utils";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
  className?: string;
};

export function PageHeader({
  eyebrow,
  title,
  description,
  className
}: PageHeaderProps) {
  return (
    <section className={cn("px-6 pt-32 sm:px-8 lg:px-12", className)}>
      <div className="mx-auto max-w-5xl text-center">
        <p className="text-xs uppercase tracking-[0.45em] text-accent-soft">
          {eyebrow}
        </p>
        <h1 className="mt-6 font-serif text-5xl leading-none text-foreground sm:text-6xl lg:text-7xl">
          {title}
        </h1>
        <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-muted sm:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
