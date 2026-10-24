import { ArrowUpRight, GithubLogo } from "@phosphor-icons/react/dist/ssr";

type Props = {
  index?: number;
  title: string;
  description: string;
  tags: string[];
  category: string;
  projectUrl?: string;
  codeUrl?: string;
  viewProjectLabel: string;
  viewCodeLabel: string;
};

const linkClass = "inline-flex items-center gap-1 rounded-full text-sm font-semibold text-muted transition-colors duration-700 ease-fluid hover:text-foreground";

export default function ProjectCard({
  index,
  title,
  description,
  tags,
  category,
  projectUrl,
  codeUrl,
  viewProjectLabel,
  viewCodeLabel,
}: Props) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-[translate,border-color,background-color] duration-700 ease-fluid hover:-translate-y-1 hover:border-line-strong hover:bg-surface-2">
      <div className="mb-6 flex items-center justify-between font-mono text-xs">
        <span className="uppercase tracking-widest text-subtle">{category}</span>
        {index != null && (
          <span className="text-subtle transition-colors duration-700 ease-fluid group-hover:text-accent">
            {String(index).padStart(2, "0")}
          </span>
        )}
      </div>

      <h3 className="mb-2 text-lg font-semibold text-foreground transition-colors duration-700 ease-fluid group-hover:text-accent-strong">{title}</h3>
      <p className="mb-6 flex-1 text-sm text-muted">{description}</p>

      <ul className="mb-6 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <li key={tag} className="rounded-full bg-surface-3 px-2 py-1 font-mono text-xs text-muted">
            {tag}
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-6 border-t border-line pt-4">
        {projectUrl && (
          <a href={projectUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
            {viewProjectLabel}
            <ArrowUpRight size={16} className="text-accent transition-transform duration-700 ease-fluid group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        )}
        {codeUrl && (
          <a href={codeUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
            <GithubLogo size={16} />
            {viewCodeLabel}
          </a>
        )}
      </div>
    </article>
  );
}
