"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import LanguageSwitcher from "./LanguageSwitcher";
import Image from "next/image";
import { useState, useEffect } from "react";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { email } from "@/lib/data";
import { useSlidingPill } from "@/lib/useSlidingPill";

const navLinks = [
  { href: "/", key: "home" },
  { href: "/about", key: "about" },
  { href: "/projects", key: "projects" },
  { href: "/contact", key: "contact" },
] as const;

export default function Navbar() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  // Sliding highlight: follows the hovered link, rests on the current page
  const { ref: listRef, pillStyle, moveTo, reset: resetPill } = useSlidingPill<HTMLUListElement>(
    '[aria-current="page"]',
    [pathname]
  );

  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(href));
  const close = () => setOpen(false);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4">
        <nav
          aria-label="Main"
          className="nav-glass pointer-events-auto mt-6 flex w-max items-center gap-2 rounded-full border border-line-strong bg-surface/80 p-2 backdrop-blur-xl"
        >
          <Link href="/" onClick={close} className="group flex shrink-0 items-center gap-2 rounded-full pr-2">
            <Image
              src="/assets/img/logo.webp"
              alt=""
              width={32}
              height={32}
              className="rounded-full transition-transform duration-700 ease-fluid group-hover:rotate-12"
              priority
            />
            <span className="text-sm font-semibold text-foreground">
              JMF<span className="text-accent">.</span>
            </span>
            <span className="sr-only">{t("home")}</span>
          </Link>

          <ul ref={listRef} onMouseLeave={resetPill} className="relative hidden items-center md:flex">
            <li
              aria-hidden
              className="absolute inset-y-0 rounded-full bg-surface-3 transition-all duration-700 ease-fluid"
              style={pillStyle}
            />
            {navLinks.slice(0, 3).map(({ href, key }) => (
              <li key={key}>
                <Link
                  href={href}
                  onMouseEnter={(e) => moveTo(e.currentTarget)}
                  onFocus={(e) => moveTo(e.currentTarget)}
                  onBlur={resetPill}
                  aria-current={isActive(href) ? "page" : undefined}
                  className="relative block rounded-full px-3 py-2 text-sm font-semibold text-muted transition-colors duration-700 ease-fluid hover:text-foreground aria-[current=page]:text-foreground"
                >
                  {t(key)}
                </Link>
              </li>
            ))}
          </ul>

          <span aria-hidden className="hidden h-4 w-px bg-line-strong md:block" />

          <LanguageSwitcher />

          <Link
            href="/contact"
            aria-current={isActive("/contact") ? "page" : undefined}
            className="btn btn-primary group hidden text-sm leading-5 md:inline-flex"
          >
            {t("contact")}
            <ArrowRight size={16} className="transition-transform duration-700 ease-fluid group-hover:translate-x-0.5" />
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t("close_menu") : t("open_menu")}
            className="relative size-10 cursor-pointer rounded-full bg-surface-3 transition-colors duration-700 ease-fluid hover:bg-surface-4 active:scale-[0.98] md:hidden"
          >
            <span
              className={`absolute inset-x-3 h-0.5 rounded-full bg-foreground transition-all duration-700 ease-fluid ${
                open ? "top-1/2 -mt-px rotate-45" : "top-4"
              }`}
            />
            <span
              className={`absolute inset-x-3 h-0.5 rounded-full bg-foreground transition-all duration-700 ease-fluid ${
                open ? "top-1/2 -mt-px -rotate-45" : "top-6"
              }`}
            />
          </button>
        </nav>
      </header>

      <div
        id="mobile-menu"
        inert={!open}
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-background/85 px-6 pt-24 pb-12 backdrop-blur-3xl transition-opacity duration-700 ease-fluid md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-2">
          {navLinks.map(({ href, key }, i) => (
            <li key={key} className="overflow-hidden">
              <Link
                href={href}
                onClick={close}
                aria-current={isActive(href) ? "page" : undefined}
                className={`flex items-baseline gap-4 py-2 text-4xl font-semibold tracking-tight text-muted transition-all duration-700 ease-fluid aria-[current=page]:text-foreground ${
                  open ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
                }`}
                style={{ transitionDelay: open ? `${100 + i * 50}ms` : "0ms" }}
              >
                <span className="font-mono text-xs text-accent">0{i + 1}</span>
                {t(key)}
              </Link>
            </li>
          ))}
        </ul>

        <a
          href={`mailto:${email}`}
          className={`border-t border-line pt-6 text-base text-muted transition-all duration-700 ease-fluid hover:text-foreground ${
            open ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
          }`}
          style={{ transitionDelay: open ? "350ms" : "0ms" }}
        >
          {email}
        </a>
      </div>
    </>
  );
}
