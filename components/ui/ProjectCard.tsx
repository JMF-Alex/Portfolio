import { ExternalLink, Code2 } from "lucide-react";

type Props = {
  title: string;
  description: string;
  tags: string[];
  category: string;
  projectUrl?: string;
  codeUrl?: string;
  viewProjectLabel: string;
  viewCodeLabel: string;
};

export default function ProjectCard({
  title,
  description,
  tags,
  projectUrl,
  codeUrl,
  viewProjectLabel,
  viewCodeLabel,
}: Props) {
  return (
    <article
      className="group flex flex-col rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1"
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.07)",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "rgba(59,130,246,0.2)";
        el.style.background = "rgba(59,130,246,0.04)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "rgba(255,255,255,0.07)";
        el.style.background = "rgba(255,255,255,0.03)";
      }}
    >
      <div style={{ height: 1, background: "rgba(59,130,246,0.4)" }} />

      <div className="flex flex-col flex-1 p-6">
        <h3 className="text-base font-bold mb-2 transition-colors duration-200" style={{ color: "rgba(255,255,255,0.85)" }}>
          {title}
        </h3>

        <p className="text-sm leading-relaxed mb-5 flex-1" style={{ color: "rgba(255,255,255,0.35)" }}>
          {description}
        </p>

        <div className="flex flex-wrap gap-2 mb-5">
          {tags.map((tag) => (
            <span key={tag} className="px-2.5 py-1 text-xs font-bold uppercase rounded-full" style={{ letterSpacing: "0.08em", color: "#3b82f6", background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.15)" }}>
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4 pt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          {projectUrl && (
            <a
              href={projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-semibold uppercase transition-colors duration-200"
              style={{ letterSpacing: "0.1em", color: "rgba(255,255,255,0.3)" }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.color = "#3b82f6")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.color =
                  "rgba(255,255,255,0.3)")
              }
            >
              <ExternalLink size={13} />
              {viewProjectLabel}
            </a>
          )}
          {codeUrl && (
            <a
              href={codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-semibold uppercase transition-colors duration-200"
              style={{ letterSpacing: "0.1em", color: "rgba(255,255,255,0.3)" }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.color = "#3b82f6")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.color =
                  "rgba(255,255,255,0.3)")
              }
            >
              <Code2 size={13} />
              {viewCodeLabel}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}