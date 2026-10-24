import { useTranslations } from "next-intl";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Link } from "@/i18n/navigation";
import SkillBadge from "@/components/ui/SkillBadge";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionTitle from "@/components/ui/SectionTitle";
import { skills } from "@/lib/data/skills";

const featuredSkills = skills.filter((skill) => skill.featured);

export default function SkillsOverview() {
  const t = useTranslations("stack");

  return (
    <section className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionTitle eyebrow={t("eyebrow")} title={t("title")} />

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {featuredSkills.map((skill, i) => (
            <AnimatedSection key={skill.name} delay={i * 60}>
              <SkillBadge {...skill} />
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection className="mt-12">
          <Link href="/about" className="group inline-flex items-center gap-2 rounded-full text-base font-semibold text-foreground transition-colors duration-700 ease-fluid hover:text-accent">
            {t("more")}
            <ArrowRight size={16} className="transition-transform duration-700 ease-fluid group-hover:translate-x-1" />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}
