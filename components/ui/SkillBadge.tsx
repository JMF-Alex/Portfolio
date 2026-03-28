import type { Skill } from "@/lib/types";

export default function SkillBadge({ name, icon: Icon, level }: Skill) {
  return (
    <div
      className="flex flex-col items-center gap-3 p-4 rounded-xl transition-all duration-300 hover:-translate-y-0.5 group"
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.07)",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "rgba(59,130,246,0.25)";
        el.style.background = "rgba(59,130,246,0.05)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "rgba(255,255,255,0.07)";
        el.style.background = "rgba(255,255,255,0.03)";
      }}
    >
      {Icon && <Icon style={{ fontSize: 22, color: "#3b82f6" }} />}
      <span className="text-xs font-bold uppercase text-center" style={{ letterSpacing: "0.1em", color: "rgba(255,255,255,0.55)" }}>
        {name}
      </span>
      {level != null && (
        <div className="w-full rounded-full overflow-hidden" style={{ height: 2, background: "rgba(255,255,255,0.06)" }}>
          <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${level}%`, background: "#3b82f6" }} />
        </div>
      )}
    </div>
  );
}