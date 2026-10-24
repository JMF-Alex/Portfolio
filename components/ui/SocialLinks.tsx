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
          className="rounded-full border border-line p-3 text-muted transition-colors duration-700 ease-fluid hover:bg-surface-2 hover:text-foreground active:scale-[0.98]"
        >
          <Icon size={16} />
        </a>
      ))}
    </div>
  );
}
