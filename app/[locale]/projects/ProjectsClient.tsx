"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import SectionTitle from "@/components/ui/SectionTitle";
import ProjectCard from "@/components/ui/ProjectCard";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { allProjects } from "@/lib/data";
import { useSlidingPill } from "@/lib/useSlidingPill";

const filters = ["all", "web", "app"] as const;
const countFor = (f: string) => (f === "all" ? allProjects.length : allProjects.filter((p) => p.category === f).length);

export default function ProjectsClient() {
  const t = useTranslations("projects");
  const [active, setActive] = useState<string>("all");
  const { ref, pillStyle } = useSlidingPill<HTMLDivElement>('[aria-pressed="true"]', [active]);

  const filtered = active === "all" ? allProjects : allProjects.filter((p) => p.category === active);

  return (
    <div className="pt-24">
      <section className="px-4 py-24 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <SectionTitle as="h1" eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />

          <AnimatedSection delay={100} className="mb-12">
            <div
              ref={ref}
              role="group"
              aria-label={t("filter_label")}
              className="relative inline-flex rounded-full border border-line bg-surface p-1"
            >
              <span aria-hidden className="absolute inset-y-1 rounded-full bg-accent transition-all duration-700 ease-fluid" style={pillStyle} />
              {filters.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setActive(f)}
                  aria-pressed={active === f}
                  className="relative cursor-pointer rounded-full px-4 py-2 text-sm font-semibold text-muted transition-colors duration-700 ease-fluid hover:text-foreground active:scale-[0.98] aria-pressed:text-black"
                >
                  {t(`filter_${f}`)}
                  <span className="ml-2 font-mono text-xs opacity-60">{countFor(f)}</span>
                </button>
              ))}
            </div>
          </AnimatedSection>

          <div key={active} className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((proj, i) => (
              <AnimatedSection key={proj.key} delay={(i % 6) * 70} className="h-full">
                <ProjectCard
                  index={i + 1}
                  title={t(`${proj.key}_title`)}
                  description={t(`${proj.key}_desc`)}
                  tags={proj.tags}
                  category={t(`category_${proj.category}`)}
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
    </div>
  );
}
