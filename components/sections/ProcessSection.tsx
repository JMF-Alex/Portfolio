import { useTranslations } from "next-intl";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionTitle from "@/components/ui/SectionTitle";

const steps = [1, 2, 3] as const;

export default function ProcessSection() {
  const t = useTranslations("process");

  return (
    <section className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionTitle eyebrow={t("eyebrow")} title={t("title")} />

        <ol className="grid gap-3 md:grid-cols-3">
          {steps.map((n, i) => (
            <li key={n}>
              <AnimatedSection delay={i * 120} className="h-full">
                <div className="h-full rounded-2xl border border-line bg-surface p-6 transition-[translate,border-color] duration-700 ease-fluid hover:-translate-y-1 hover:border-line-strong md:p-8">
                  <span className="font-mono text-sm text-accent">0{n}</span>
                  <h3 className="mt-6 text-xl font-semibold text-foreground">{t(`step${n}_title`)}</h3>
                  <p className="mt-3 text-base text-muted">{t(`step${n}_desc`)}</p>
                </div>
              </AnimatedSection>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
