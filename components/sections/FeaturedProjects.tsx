"use client";

import { useTranslations } from "next-intl";
import ProjectCard from "@/components/ui/ProjectCard";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionTitle from "@/components/ui/SectionTitle";
import { allProjects } from "@/lib/data";

const featuredProjects = allProjects.filter((p) => p.featured);

export default function FeaturedProjects() {
  const t = useTranslations("projects");

  return (
    <section className="relative py-24 px-6 bg-surface/70">
      <div className="max-w-6xl mx-auto">
        <SectionTitle title={t("title")} subtitle={t("subtitle")} />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((proj, i) => (
            <AnimatedSection key={proj.key} delay={i * 100}>
              <ProjectCard
                title={t(`${proj.key}_title`)}
                description={t(`${proj.key}_desc`)}
                tags={proj.tags}
                category={proj.category}
                projectUrl={proj.projectUrl}
                codeUrl={proj.codeUrl}
                viewProjectLabel={t("view_project")}
                viewCodeLabel={t("view_code")}
              />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}