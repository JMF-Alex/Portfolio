"use client";

import { useTranslations } from "next-intl";
import SkillBadge from "@/components/ui/SkillBadge";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionTitle from "@/components/ui/SectionTitle";
import { skills } from "@/lib/data/skills";

const featuredSkills = skills.filter((skill) => skill.featured);

export default function SkillsOverview() {
  const t = useTranslations("about");

  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionTitle title={t("skills_title")} />

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {featuredSkills.map((skill, i) => (
            <AnimatedSection key={skill.name} delay={i * 60}>
              <SkillBadge {...skill} />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
