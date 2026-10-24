import { useTranslations } from "next-intl";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Link } from "@/i18n/navigation";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { email } from "@/lib/data";

export default function CtaSection() {
  const t = useTranslations("cta");

  return (
    <section className="px-4 py-24 sm:px-6">
      <AnimatedSection className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center rounded-3xl border border-line bg-warm px-6 py-16 text-center md:py-24">
          <h2 className="max-w-[680px] text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
            {t("title_1")} <br className="hidden sm:block" />
            <span className="text-accent">{t("title_2")}</span>
          </h2>
          <p className="mt-6 max-w-[680px] text-lg text-muted">{t("desc")}</p>
          <div className="mt-10 flex flex-col items-center gap-4">
            <Link href="/contact" className="btn btn-primary group">
              {t("button")}
              <ArrowRight size={16} className="transition-transform duration-700 ease-fluid group-hover:translate-x-1" />
            </Link>
            <a href={`mailto:${email}`} className="text-sm text-subtle transition-colors duration-700 ease-fluid hover:text-foreground">
              {email}
            </a>
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
}
