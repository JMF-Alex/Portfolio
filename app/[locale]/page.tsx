import dynamic from "next/dynamic";
import { setRequestLocale } from "next-intl/server";

const HeroSection = dynamic(
  () => import("@/components/sections/HeroSection"),
);
const FeaturedProjects = dynamic(
  () => import("@/components/sections/FeaturedProjects"),
);
const SkillsOverview = dynamic(
  () => import("@/components/sections/SkillsOverview"),
);

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <HeroSection />
      <FeaturedProjects />
      <SkillsOverview />
    </>
  );
}
