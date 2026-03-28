"use client";

import SkillBadge from "@/components/ui/SkillBadge";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { skills } from "@/lib/data";

export default function SkillsGrid() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
      {skills.map((skill, i) => (
        <AnimatedSection key={skill.name} delay={i * 50}>
          <SkillBadge {...skill} />
        </AnimatedSection>
      ))}
    </div>
  );
}