"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import SectionTitle from "@/components/ui/SectionTitle";
import ProjectCard from "@/components/ui/ProjectCard";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { allProjects } from "@/lib/data";

const filters = ["all", "web", "app"] as const;

export default function ProjectsClient() {
  const t = useTranslations("projects");
  const [active, setActive] = useState<string>("all");

  const filtered = active === "all" ? allProjects : allProjects.filter((p) => p.category === active);

  return (
    <div className="pt-24">
      <div className="fixed inset-0 pointer-events-none z-0" style={{ background: "radial-gradient(ellipse 55% 45% at 50% 20%, rgba(59,130,246,0.06) 0%, transparent 70%)" }}/>

      <section className="relative z-10 py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <SectionTitle title={t("title")} subtitle={t("subtitle")} />

          <div className="flex items-center justify-center gap-2 mb-14 flex-wrap">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className="text-xs font-bold uppercase transition-all duration-200 active:scale-95 cursor-pointer"
                style={{
                  padding: "8px 20px",
                  borderRadius: 999,
                  letterSpacing: "0.12em",
                  background: active === f ? "#3b82f6" : "rgba(255,255,255,0.04)",
                  border: active === f ? "1px solid #3b82f6" : "1px solid rgba(255,255,255,0.08)",
                  color: active === f ? "#fff" : "rgba(255,255,255,0.35)",
                  boxShadow: active === f ? "0 4px 20px rgba(59,130,246,0.2)" : "none",
                }}
                onMouseEnter={(e) => {
                  if (active === f) return;
                  const el = e.currentTarget;
                  el.style.borderColor = "rgba(59,130,246,0.3)";
                  el.style.color = "rgba(255,255,255,0.7)";
                  el.style.background = "rgba(59,130,246,0.06)";
                }}
                onMouseLeave={(e) => {
                  if (active === f) return;
                  const el = e.currentTarget;
                  el.style.borderColor = "rgba(255,255,255,0.08)";
                  el.style.color = "rgba(255,255,255,0.35)";
                  el.style.background = "rgba(255,255,255,0.04)";
                }}
              >
                {t(`filter_${f}`)}
              </button>
            ))}
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((proj, i) => (
              <AnimatedSection key={proj.key} delay={i * 80}>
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
    </div>
  );
}
