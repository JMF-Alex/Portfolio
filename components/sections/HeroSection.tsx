"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ArrowRight, Mail } from "lucide-react";
import { useEffect, useState } from "react";

export default function HeroSection() {
  const t = useTranslations("hero");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(timer);
  }, []);

  const anim = (delay: number) => ({
    opacity: mounted ? 1 : 0,
    transform: mounted ? "translateY(0)" : "translateY(20px)",
    transition: `opacity 0.9s ease, transform 0.9s ease`,
    transitionDelay: `${delay}ms`,
  });

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 55% 45% at 50% 42%, rgba(59,130,246,0.07) 0%, transparent 70%)" }} />

      <div className="relative z-10 w-full max-w-2xl mx-auto px-6 text-center">
        <h1 className="font-black tracking-tighter mb-5 leading-none" style={{ fontSize: "clamp(3.5rem, 10vw, 7rem)", color: "#3b82f6", ...anim(80) }}>
          {t("name")}
        </h1>

        <p className="text-xs md:text-sm font-bold uppercase mb-8" style={{ letterSpacing: "0.25em", color: "rgba(255,255,255,0.25)", ...anim(180) }}>
          {t("role")}
        </p>

        <div className="flex items-center justify-center gap-3 mb-5">
          <div className="h-px w-12 bg-border" />
          <div className="w-1 h-1 rounded-full bg-blue-500/40" />
          <div className="h-px w-12 bg-border" />
        </div>

        <p className="max-w-md mx-auto text-sm md:text-base leading-relaxed mb-12" style={{ color: "rgba(255,255,255,0.35)", ...anim(300) }}>
          {t("description")}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3" style={anim(400)}>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 text-sm font-bold text-white active:scale-[0.98] transition-all duration-200"
            style={{
              padding: "14px 28px",
              borderRadius: 10,
              background: "#3b82f6",
              boxShadow: "0 8px 24px rgba(59,130,246,0.2)",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.background = "#2563eb")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.background = "#3b82f6")
            }
          >
            {t("cta_projects")}
            <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform duration-200" />
          </Link>

          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 text-sm font-semibold active:scale-[0.98] transition-all duration-200"
            style={{
              padding: "14px 28px",
              borderRadius: 10,
              border: "1px solid rgba(255,255,255,0.08)",
              background: "rgba(255,255,255,0.03)",
              color: "rgba(255,255,255,0.45)",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.borderColor = "rgba(59,130,246,0.3)";
              el.style.background = "rgba(59,130,246,0.05)";
              el.style.color = "rgba(255,255,255,0.75)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.borderColor = "rgba(255,255,255,0.08)";
              el.style.background = "rgba(255,255,255,0.03)";
              el.style.color = "rgba(255,255,255,0.45)";
            }}
          >
            <Mail size={15} />
            {t("cta_contact")}
          </Link>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none" style={{ background: "linear-gradient(to top, var(--background), transparent)" }} />
    </section>
  );
}