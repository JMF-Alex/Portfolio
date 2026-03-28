import type { Skill } from "@/lib/types";
import { BiLogoDocker, BiLogoPostgresql, BiLogoTypescript } from "react-icons/bi";
import { FaGitAlt } from "react-icons/fa";
import { FiShield } from "react-icons/fi";
import { RiJavascriptFill, RiNextjsFill, RiNodejsLine, RiReactjsFill, RiTailwindCssFill } from "react-icons/ri";
import { SiMariadb, SiNginx } from "react-icons/si";

export const skills: Skill[] = [
  { name: "React", icon: RiReactjsFill, level: 91, featured: true },
  { name: "Next.js", icon: RiNextjsFill, level: 86, featured: true },
  { name: "TypeScript", icon: BiLogoTypescript, level: 86, featured: true },
  { name: "JavaScript", icon: RiJavascriptFill, level: 89},
  { name: "Node.js", icon: RiNodejsLine, level: 81, featured: true },
  { name: "Tailwind CSS", icon: RiTailwindCssFill, level: 92, featured: true },
  { name: "MariaDB", icon: SiMariadb, level: 59},
  { name: "PostgreSQL", icon: BiLogoPostgresql, level: 51, featured: true },
  { name: "Docker", icon: BiLogoDocker, level: 66, featured: true },
  { name: "Git", icon: FaGitAlt, level: 90, featured: true },
  { name: "Nginx", icon: SiNginx, level: 97},
  { name: "eBPF/XDP", icon: FiShield, level: 82 },
];