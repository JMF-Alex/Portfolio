"use client";

import { useTranslations } from "next-intl";
import { Heart } from "lucide-react";
import { socials } from "@/lib/data";

export default function Footer() {
  const t = useTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer style={{ borderTop: "1px solid rgba(255,255,255,0.06)", background: "rgba(0,0,0,0.3)" }}>
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-xs font-bold uppercase" style={{ letterSpacing: "0.12em", color: "rgba(255,255,255,0.2)" }}>
            © {year} JMF. {t("rights")}
          </p>

          <div className="flex items-center gap-2">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="p-2 rounded-lg transition-all duration-200"
                style={{
                  color: "rgba(255,255,255,0.25)",
                  background: "transparent",
                  border: "1px solid transparent",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.color = "#3b82f6";
                  el.style.background = "rgba(59,130,246,0.08)";
                  el.style.borderColor = "rgba(59,130,246,0.15)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.color = "rgba(255,255,255,0.25)";
                  el.style.background = "transparent";
                  el.style.borderColor = "transparent";
                }}
              >
                <Icon size={16} />
              </a>
            ))}
          </div>

          <p className="text-xs font-bold uppercase flex items-center gap-1.5" style={{ letterSpacing: "0.12em", color: "rgba(255,255,255,0.2)" }}>
            {t("built_with")}
            <Heart size={11} style={{ color: "#3b82f6" }} />
          </p>

        </div>
      </div>
    </footer>
  );
}