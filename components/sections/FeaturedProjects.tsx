import type { CSSProperties } from "react";
import { useTranslations } from "next-intl";
import { ArrowRight, ArrowUpRight, GithubLogo } from "@phosphor-icons/react/dist/ssr";
import { Link } from "@/i18n/navigation";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionTitle from "@/components/ui/SectionTitle";
import { allProjects } from "@/lib/data";

const featuredProjects = allProjects.filter((p) => p.featured);
const total = String(featuredProjects.length).padStart(2, "0");

export default function FeaturedProjects() {
  const t = useTranslations();

  return (
    <section id="work" className="scroll-mt-24 px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionTitle eyebrow={t("featured.eyebrow")} title={t("featured.title")} />

        <ol
          className="flex flex-col gap-8"
          style={{ timelineScope: featuredProjects.map((_, i) => `--card-${i}`).join(", ") } as CSSProperties}
        >
          {featuredProjects.map((proj, i) => (
            <li
              key={proj.key}
              className="stack-card sticky"
              style={{ top: `${112 + i * 24}px`, "--self": `--card-${i}` } as CSSProperties}
            >
              <AnimatedSection>
                <article
                  className={`grid gap-8 rounded-3xl border border-line bg-surface p-6 shadow-2xl shadow-black transition-colors duration-700 ease-fluid hover:border-line-strong md:grid-cols-3 md:p-12 ${
                    i < featuredProjects.length - 1 ? "stack-recede" : ""
                  }`}
                  style={{ "--next": `--card-${i + 1}` } as CSSProperties}
                >
                  <div className="flex items-center justify-between md:flex-col md:items-start">
                    <span className="font-mono text-sm text-accent">
                      {String(i + 1).padStart(2, "0")} <span className="text-subtle">/ {total}</span>
                    </span>
                    <span className="rounded-full border border-line px-3 py-1 font-mono text-xs uppercase tracking-widest text-muted">
                      {t(`projects.category_${proj.category}`)}
                    </span>
                  </div>

                  <div className="flex flex-col md:col-span-2">
                    <h3 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
                      {t(`projects.${proj.key}_title`)}
                    </h3>
                    <p className="mt-4 max-w-[680px] text-lg text-muted">{t(`projects.${proj.key}_desc`)}</p>

                    <ul className="mt-8 flex flex-wrap gap-2">
                      {proj.tags.map((tag) => (
                        <li key={tag} className="rounded-full bg-surface-3 px-3 py-1 font-mono text-xs text-muted">
                          {tag}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-12 flex flex-wrap gap-3">
                      <a href={proj.projectUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary group">
                        {t("projects.view_project")}
                        <ArrowUpRight size={16} className="transition-transform duration-700 ease-fluid group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                      {proj.codeUrl && (
                        <a href={proj.codeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                          <GithubLogo size={16} />
                          {t("projects.view_code")}
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </AnimatedSection>
            </li>
          ))}
        </ol>

        <AnimatedSection className="mt-12">
          <Link href="/projects" className="group inline-flex items-center gap-2 rounded-full text-base font-semibold text-foreground transition-colors duration-700 ease-fluid hover:text-accent">
            {t("featured.see_all", { count: allProjects.length })}
            <ArrowRight size={16} className="transition-transform duration-700 ease-fluid group-hover:translate-x-1" />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}
