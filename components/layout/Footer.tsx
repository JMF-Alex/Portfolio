import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import SocialLinks from "@/components/ui/SocialLinks";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { email } from "@/lib/data";

const links = ["home", "about", "projects", "contact"] as const;

export default function Footer() {
  const t = useTranslations();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-base font-semibold text-foreground">JMF</p>
          <p className="mt-1 text-sm text-muted">{t("footer.info")}</p>
          <a href={`mailto:${email}`} className="mt-1 inline-block text-sm text-muted transition-colors duration-700 ease-fluid hover:text-foreground">
            {email}
          </a>
        </div>

        <nav aria-label={t("footer.nav")}>
          <ul className="flex flex-wrap gap-6">
            {links.map((key) => (
              <li key={key}>
                <Link
                  href={key === "home" ? "/" : `/${key}`}
                  className="text-sm text-muted transition-colors duration-700 ease-fluid hover:text-foreground"
                >
                  {t(`nav.${key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <SocialLinks />
      </div>

      <AnimatedSection className="mx-auto max-w-6xl overflow-hidden px-4 sm:px-6">
        <p aria-hidden className="select-none text-8xl font-semibold tracking-tight text-surface-3 sm:text-9xl">
          JMF<span className="text-accent">.</span>
        </p>
      </AnimatedSection>

      <p className="mx-auto max-w-6xl px-4 pt-6 pb-8 text-xs text-subtle sm:px-6">
        © {year} JMF. {t("footer.rights")}
      </p>
    </footer>
  );
}
