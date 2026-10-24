import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import ProjectsClient from "./ProjectsClient";
import CtaSection from "@/components/sections/CtaSection";

export const metadata: Metadata = {
  title: "Projects",
};

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function ProjectsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <ProjectsClient />
      <CtaSection />
    </>
  );
}