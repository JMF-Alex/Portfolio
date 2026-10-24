import type { Skill } from "@/lib/types";

export default function SkillBadge({ name, icon: Icon, level }: Skill) {
  return (
    <div className="group flex h-full flex-col gap-4 rounded-2xl border border-line bg-surface p-4 transition-[translate,border-color] duration-700 ease-fluid hover:-translate-y-0.5 hover:border-line-strong">
      <div className="flex items-center justify-between">
        {Icon && <Icon size={24} className="text-foreground transition-colors duration-700 ease-fluid group-hover:text-accent" aria-hidden />}
        <span className="font-mono text-xs text-subtle">{level}%</span>
      </div>
      <span className="text-sm font-semibold text-foreground">{name}</span>
      <div className="h-1 w-full overflow-hidden rounded-full bg-surface-3" role="presentation">
        <div className="skill-bar h-full rounded-full bg-accent" style={{ width: `${level}%` }} />
      </div>
    </div>
  );
}
