import AnimatedSection from "@/components/ui/AnimatedSection";

type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  as?: "h1" | "h2";
};

export default function SectionTitle({ eyebrow, title, subtitle, as: Heading = "h2" }: Props) {
  return (
    <AnimatedSection className="mb-12 max-w-[680px] md:mb-16">
      {eyebrow && (
        <p className="mb-4 font-mono text-xs font-medium uppercase tracking-widest text-muted">
          {eyebrow}
        </p>
      )}
      <Heading className="text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
        {title}
      </Heading>
      {subtitle && <p className="mt-4 text-lg text-muted">{subtitle}</p>}
    </AnimatedSection>
  );
}
