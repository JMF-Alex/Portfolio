import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import SectionTitle from "@/components/ui/SectionTitle";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { Briefcase } from "lucide-react";
import { experiences } from "@/lib/data";
import SkillsGrid from "@/components/ui/SkillsGrid";

export const metadata: Metadata = {
  title: "About",
};

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("about");

  return (
    <div className="pt-24">

      <div className="fixed inset-0 pointer-events-none z-0" style={{ background: "radial-gradient(ellipse 55% 45% at 50% 20%, rgba(59,130,246,0.06) 0%, transparent 70%)" }} />

      <section className="relative z-10 py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <SectionTitle title={t("title")} subtitle={t("subtitle")} />

          <AnimatedSection>
            <div className="rounded-2xl p-8 md:p-10" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
              <h3 className="text-base font-bold uppercase mb-5" style={{ letterSpacing: "0.18em", color: "#3b82f6" }}>
                {t("bio_title")}
              </h3>
              <p className="leading-relaxed mb-4 text-sm md:text-base" style={{ color: "rgba(255,255,255,0.45)" }}>
                {t("bio_p1")}
              </p>
              <p className="leading-relaxed text-sm md:text-base" style={{ color: "rgba(255,255,255,0.45)" }}>
                {t("bio_p2")}
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="relative z-10 py-24 px-6 bg-surface/70">
        <div className="max-w-5xl mx-auto">
          <SectionTitle title={t("skills_title")} />
          <SkillsGrid />
        </div>
      </section>

      <section className="relative z-10 py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <SectionTitle title={t("experience_title")} />

          <div className="relative">
            <div className="absolute top-2 bottom-2" style={{ left: 19, width: 1, background: "linear-gradient(to bottom, rgba(59,130,246,0.4), rgba(59,130,246,0.1), transparent)" }} />

            <div className="space-y-8">
              {experiences.map((exp, i) => (
                <AnimatedSection key={exp.roleKey} delay={i * 120}>
                  <div className="relative pl-12">
                    <div className="absolute rounded-full" style={{ left: 12, top: 6, width: 16, height: 16, background: "rgba(59,130,246,0.15)", border: "2px solid #3b82f6" }} />

                    <div className="rounded-2xl p-6" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
                      <div className="flex items-start justify-between flex-wrap gap-2 mb-3">
                        <div>
                          <h4 className="font-bold text-sm md:text-base" style={{ color: "rgba(255,255,255,0.85)" }}>
                            {t(exp.roleKey)}
                          </h4>
                          <p className="text-xs font-semibold flex items-center gap-1.5 mt-1" style={{ color: "#3b82f6" }}>
                            <Briefcase size={12} />
                            {t(exp.companyKey)}
                          </p>
                        </div>
                        <span className="text-xs font-bold uppercase px-3 py-1 rounded-full" style={{ letterSpacing: "0.1em", color: "rgba(255,255,255,0.3)", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
                          {t(exp.periodKey)}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.35)" }}>
                        {t(exp.descKey)}
                      </p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}