"use client";

import { useLocale, useTranslations } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

export default function LanguageSwitcher() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  return (
    <div role="group" aria-label={t("language")} className="flex rounded-full border border-line p-0.5">
      {routing.locales.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-pressed={code === locale}
          onClick={() => router.replace(pathname, { locale: code, scroll: false })}
          className="cursor-pointer rounded-full px-2 py-1 font-mono text-xs font-medium uppercase text-subtle transition-colors duration-700 ease-fluid hover:text-foreground aria-pressed:bg-surface-3 aria-pressed:text-foreground"
        >
          {code}
        </button>
      ))}
    </div>
  );
}
