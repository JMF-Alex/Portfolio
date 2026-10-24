import type { Metadata } from "next";
import Image from "next/image";
import { setRequestLocale, getTranslations } from "next-intl/server";
import SectionTitle from "@/components/ui/SectionTitle";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { Link } from "@/i18n/navigation";
import { allProjects, experiences, skills, socials, startYear } from "@/lib/data";
import SkillsGrid from "@/components/ui/SkillsGrid";
import CtaSection from "@/components/sections/CtaSection";

const RISE = "animate-rise motion-reduce:animate-none";
const delay = (ms: number) => ({ animationDelay: `${ms}ms` });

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
  const github = socials[0];
  const facts = [
    { label: t("fact_since"), value: startYear },
    { label: t("fact_projects"), value: allProjects.length },
    { label: t("fact_stack"), value: skills.filter((s) => s.featured).slice(0, 3).map((s) => s.name).join(" · ") },
  ];

  return (
    <div className="pt-24">
      <section className="overflow-hidden px-4 pt-16 pb-24 sm:px-6">
        <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[7fr_5fr]">
          <div>
            <p style={delay(0)} className={`${RISE} mb-6 flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-widest text-muted`}>
              <span aria-hidden className="size-1 rounded-full bg-accent" />
              {t("eyebrow")}
            </p>
            <h1
              style={delay(100)}
              className={`${RISE} max-w-[680px] bg-linear-to-r from-[#fbf7f0] to-[#9c9384] bg-clip-text pb-2 text-4xl font-semibold tracking-tight text-balance text-transparent sm:text-5xl`}
            >
              {t("headline")}
            </h1>
            <p style={delay(200)} className={`${RISE} mt-6 max-w-[680px] text-lg text-muted`}>{t("bio_p1")}</p>
            <p style={delay(250)} className={`${RISE} mt-4 max-w-[680px] text-lg text-muted`}>{t("bio_p2")}</p>
            <div style={delay(300)} className={`${RISE} mt-10`}>
              <Link href="/contact" className="btn btn-primary group">
                {t("cta")}
                <ArrowRight size={16} className="transition-transform duration-700 ease-fluid group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <aside style={delay(400)} className={`${RISE} rounded-3xl border border-line bg-surface p-2 shadow-2xl shadow-black`}>
            <div className="flex items-center gap-6 rounded-2xl bg-surface-2 p-6">
              <Image
                src="/assets/img/logo.webp"
                alt={t("avatar_alt")}
                width={80}
                height={80}
                className="float rounded-2xl border border-line-strong [image-rendering:pixelated]"
                priority
              />
              <div>
                <p className="text-xl font-semibold text-foreground">
                  JMF<span className="text-accent">.</span>
                </p>
                <p className="mt-1 text-sm text-muted">{t("role")}</p>
              </div>
            </div>
            <dl className="divide-y divide-line px-6">
              {facts.map(({ label, value }) => (
                <div key={label} className="flex items-center justify-between gap-6 py-4">
                  <dt className="text-sm text-muted">{label}</dt>
                  <dd className="text-right font-mono text-sm text-foreground">{value}</dd>
                </div>
              ))}
            </dl>
            <a
              href={github.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-2xl bg-surface-2 p-4 text-sm font-semibold text-foreground transition-colors duration-700 ease-fluid hover:bg-surface-3"
            >
              <span className="flex items-center gap-2">
                <github.icon size={16} />
                {github.href.replace("https://", "")}
              </span>
              <ArrowUpRight size={16} className="text-accent transition-transform duration-700 ease-fluid group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </aside>
        </div>

        <div aria-hidden style={delay(600)} className={`${RISE} marquee mx-auto mt-24 max-w-6xl overflow-hidden`}>
          <ul className="marquee-track flex w-max">
            {[...skills, ...skills].map(({ name, icon: Icon }, i) => (
              <li key={i} className="mr-3 flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-muted">
                <Icon size={16} />
                {name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-4 py-24 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <SectionTitle eyebrow={t("skills_eyebrow")} title={t("skills_title")} />
          <SkillsGrid />
        </div>
      </section>

      <section className="px-4 py-24 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <SectionTitle eyebrow={t("experience_eyebrow")} title={t("experience_title")} />

          <ol className="timeline relative flex max-w-3xl flex-col gap-8">
            <span aria-hidden className="absolute top-2 bottom-2 left-2 w-px bg-line">
              <span className="timeline-fill block h-full w-full bg-accent" />
            </span>

            {experiences.map((exp, i) => (
              <li key={exp.roleKey} className="relative pl-12">
                <span aria-hidden className="absolute top-2 left-0 size-4 rounded-full border-2 border-accent bg-background" />
                <AnimatedSection delay={i * 120}>
                  <p className="font-mono text-xs uppercase tracking-widest text-subtle">{t(exp.periodKey)}</p>
                  <h3 className="mt-2 text-xl font-semibold text-foreground">{t(exp.roleKey)}</h3>
                  <p className="mt-1 text-sm text-accent">{t(exp.companyKey)}</p>
                  <p className="mt-3 text-base text-muted">{t(exp.descKey)}</p>
                </AnimatedSection>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaSection />
    </div>
  );
}
