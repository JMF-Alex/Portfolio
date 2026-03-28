"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import LanguageSwitcher from "./LanguageSwitcher";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "/", key: "home" },
  { href: "/about", key: "about" },
  { href: "/projects", key: "projects" },
  { href: "/contact", key: "contact" },
] as const;

export default function Navbar() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(0,0,0,0.6)" : "transparent",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "1px solid transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(16px)" : "none",
      }}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

        <Link href="/" className="flex items-center gap-2 group" aria-label="Home">
          <Image
            src="/assets/img/logo.webp"
            alt="Logo"
            width={32}
            height={32}
            className="rounded-lg transition-transform duration-200 group-hover:scale-105"
            priority
          />
        </Link>

        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map(({ href, key }) => {
            const isActive = pathname === href || (href !== "/" && pathname.startsWith(href));
            return (
              <li key={key}>
                <Link
                  href={href}
                  className="px-4 py-2 rounded-lg text-xs font-bold uppercase transition-all duration-200"
                  style={{
                    letterSpacing: "0.12em",
                    color: isActive ? "#3b82f6" : "rgba(255,255,255,0.35)",
                    background: isActive ? "rgba(59,130,246,0.08)" : "transparent",
                    border: isActive ? "1px solid rgba(59,130,246,0.15)" : "1px solid transparent",
                  }}
                  onMouseEnter={(e) => {
                    if (isActive) return;
                    const el = e.currentTarget as HTMLElement;
                    el.style.color = "rgba(255,255,255,0.75)";
                    el.style.background = "rgba(255,255,255,0.04)";
                  }}
                  onMouseLeave={(e) => {
                    if (isActive) return;
                    const el = e.currentTarget as HTMLElement;
                    el.style.color = "rgba(255,255,255,0.35)";
                    el.style.background = "transparent";
                  }}
                >
                  {t(key)}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden p-2 rounded-lg transition-all duration-200"
            aria-label="Toggle menu"
            style={{ color: "rgba(255,255,255,0.4)" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.85)";
              (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.04)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.4)";
              (e.currentTarget as HTMLElement).style.background = "transparent";
            }}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* mobile -------------------- */}
      {mobileOpen && (
        <div
          style={{
            background: "rgba(0,0,0,0.85)",
            borderTop: "1px solid rgba(255,255,255,0.06)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
          }}
        >
          <ul className="flex flex-col p-3 gap-1">
            {navLinks.map(({ href, key }) => {
              const isActive =
                pathname === href || (href !== "/" && pathname.startsWith(href));
              return (
                <li key={key}>
                  <Link
                    href={href}
                    className="block px-4 py-3 rounded-lg text-xs font-bold uppercase transition-all duration-200"
                    style={{
                      letterSpacing: "0.12em",
                      color: isActive ? "#3b82f6" : "rgba(255,255,255,0.35)",
                      background: isActive
                        ? "rgba(59,130,246,0.08)"
                        : "transparent",
                      border: isActive
                        ? "1px solid rgba(59,130,246,0.15)"
                        : "1px solid transparent",
                    }}
                  >
                    {t(key)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}