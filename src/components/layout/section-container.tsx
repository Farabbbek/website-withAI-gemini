import { cn } from "@/lib/utils";

export function SectionContainer({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  return (
    <section className={cn("mx-auto w-full max-w-6xl px-4 md:px-6", className)} {...props}>
      {children}
    </section>
  );
}
