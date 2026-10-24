import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ArrowRight, ArrowDown } from "@phosphor-icons/react/dist/ssr";
import { allProjects, skills, startYear } from "@/lib/data";

const RISE = "animate-rise motion-reduce:animate-none";
const delay = (ms: number) => ({ animationDelay: `${ms}ms` });

const deployLog = [
  { prefix: "$", text: "git push origin main", tone: "text-foreground" },
  { prefix: "→", text: "next build", tone: "text-muted" },
  { prefix: "✓", text: "Compiled successfully in 2.6s", tone: "text-muted" },
  { prefix: "✓", text: "Generated 10 static pages", tone: "text-muted" },
  { prefix: "→", text: "docker compose up -d --build", tone: "text-muted" },
  { prefix: "✓", text: "nginx: configuration test is successful", tone: "text-muted" },
  { prefix: "●", text: "Live in production", tone: "text-accent" },
];

export default function HeroSection() {
  const t = useTranslations("hero");

  const proof = [
    { value: allProjects.length, label: t("proof_projects") },
    { value: new Date().getFullYear() - startYear, label: t("proof_years") },
    { value: skills.length, label: t("proof_skills") },
  ];

  return (
    <section className="hero-timeline relative flex min-h-svh items-center overflow-hidden px-4 pt-24 pb-16 sm:px-6">
      <div className="hero-exit mx-auto grid w-full max-w-6xl items-center gap-16 lg:grid-cols-[7fr_5fr]">
        <div>
          <p style={delay(0)} className={`${RISE} mb-6 flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-widest text-muted`}>
            <span aria-hidden className="size-1 rounded-full bg-accent" />
            {t("role")}
          </p>

          <h1
            style={delay(100)}
            className={`${RISE} max-w-[680px] bg-linear-to-r from-[#fbf7f0] to-[#9c9384] bg-clip-text pb-2 text-4xl font-semibold tracking-tight text-transparent sm:text-5xl`}
          >
            <span className="block text-balance">{t("title_1")}</span>
            <span className="block text-balance">{t("title_2")}</span>
          </h1>

          <p style={delay(200)} className={`${RISE} mt-6 max-w-[680px] text-lg text-muted`}>
            {t("description")}
          </p>

          <div style={delay(300)} className={`${RISE} mt-10`}>
            <Link href="/contact" className="btn btn-primary group">
              {t("cta")}
              <ArrowRight size={16} className="transition-transform duration-700 ease-fluid group-hover:translate-x-1" />
            </Link>
          </div>

          <dl style={delay(400)} className={`${RISE} mt-16 grid max-w-[680px] grid-cols-3 gap-6 border-t border-line pt-8`}>
            {proof.map(({ value, label }) => (
              <div key={label} className="flex flex-col-reverse">
                <dt className="mt-1 text-sm text-muted">{label}</dt>
                <dd className="font-mono text-3xl font-medium text-foreground">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure
          style={delay(500)}
          aria-label={t("terminal_label")}
          className={`${RISE} hidden rounded-2xl border border-line bg-surface p-2 shadow-2xl shadow-black lg:block`}
        >
          <div className="flex items-center gap-2 px-3 py-2">
            <span className="size-3 rounded-full bg-surface-4" />
            <span className="size-3 rounded-full bg-surface-4" />
            <span className="size-3 rounded-full bg-surface-4" />
            <span className="ml-3 font-mono text-xs text-subtle">deploy.log</span>
          </div>
          <pre className="rounded-lg border border-line bg-background p-6 font-mono text-sm">
            {deployLog.map((line, i) => (
              <span key={line.text} className={`term-line block ${line.tone}`} style={delay(900 + i * 350)}>
                <span className="mr-3 inline-block w-3 text-subtle">{line.prefix}</span>
                {line.text}
              </span>
            ))}
            <span className="term-line block" style={delay(900 + deployLog.length * 350)}>
              <span className="mr-3 inline-block w-3 text-subtle">$</span>
              <span className="term-cursor inline-block h-4 w-2 translate-y-0.5 bg-accent" />
            </span>
          </pre>
        </figure>
      </div>

      <a
        href="#work"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-2 rounded-full text-xs text-subtle transition-colors duration-700 ease-fluid hover:text-foreground md:flex"
      >
        <ArrowDown size={16} className="animate-bounce motion-reduce:animate-none" />
        {t("scroll")}
      </a>
    </section>
  );
}
