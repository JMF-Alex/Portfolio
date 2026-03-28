"use client";

import { socials } from "@/lib/data";

export default function SocialLinks() {
  return (
    <div className="flex gap-2">
      {socials.map(({ icon: Icon, href, label }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="p-2.5 rounded-lg transition-all duration-200"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.07)",
            color: "rgba(255,255,255,0.35)",
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget as HTMLElement;
            el.style.borderColor = "rgba(59,130,246,0.3)";
            el.style.background = "rgba(59,130,246,0.08)";
            el.style.color = "#3b82f6";
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget as HTMLElement;
            el.style.borderColor = "rgba(255,255,255,0.07)";
            el.style.background = "rgba(255,255,255,0.04)";
            el.style.color = "rgba(255,255,255,0.35)";
          }}
        >
          <Icon size={17} />
        </a>
      ))}
    </div>
  );
}