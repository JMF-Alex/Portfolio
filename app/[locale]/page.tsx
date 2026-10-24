import { getTranslations, setRequestLocale } from "next-intl/server";
import HeroSection from "@/components/sections/HeroSection";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import SkillsOverview from "@/components/sections/SkillsOverview";
import ProcessSection from "@/components/sections/ProcessSection";
import CtaSection from "@/components/sections/CtaSection";
import TaglineReveal from "@/components/ui/TaglineReveal";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("tagline");

  return (
    <>
      <HeroSection />
      <FeaturedProjects />
      <section className="px-4 py-24 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <TaglineReveal text={t("text")} />
        </div>
      </section>
      <SkillsOverview />
      <ProcessSection />
      <CtaSection />
    </>
  );
}
