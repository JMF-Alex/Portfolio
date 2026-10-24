import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { EnvelopeSimple } from "@phosphor-icons/react/dist/ssr";
import SectionTitle from "@/components/ui/SectionTitle";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SocialLinks from "@/components/ui/SocialLinks";
import ContactForm from "@/components/ui/ContactForm";
import { email } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
};

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("contact");

  return (
    <div className="pt-24">
      <section className="px-4 py-24 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <SectionTitle as="h1" eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />

          <div className="grid gap-3 md:grid-cols-5">
            <AnimatedSection className="md:col-span-3">
              <div className="rounded-3xl border border-line bg-surface p-6 md:p-8">
                <ContactForm
                  labels={{
                    name_label: t("name_label"),
                    name_placeholder: t("name_placeholder"),
                    email_label: t("email_label"),
                    email_placeholder: t("email_placeholder"),
                    message_label: t("message_label"),
                    message_placeholder: t("message_placeholder"),
                    send: t("send"),
                    success: t("success"),
                    name_required: t("name_required"),
                    email_invalid: t("email_invalid"),
                    message_required: t("message_required"),
                    subject: t("subject"),
                  }}
                />
              </div>
            </AnimatedSection>

            <AnimatedSection delay={150} className="md:col-span-2">
              <aside className="flex h-full flex-col justify-between gap-8 rounded-3xl border border-line bg-surface p-6 md:p-8">
                <div>
                  <h2 className="text-xl font-semibold text-foreground">{t("info_title")}</h2>
                  <p className="mt-3 text-base text-muted">{t("info_desc")}</p>

                  <a
                    href={`mailto:${email}`}
                    className="mt-8 flex items-center gap-3 rounded-2xl border border-line p-4 transition-colors duration-700 ease-fluid hover:bg-surface-2"
                  >
                    <EnvelopeSimple size={20} className="text-accent" />
                    <span>
                      <span className="block font-mono text-xs uppercase tracking-widest text-subtle">{t("email_me")}</span>
                      <span className="block text-base font-semibold text-foreground">{email}</span>
                    </span>
                  </a>
                </div>

                <div>
                  <p className="mb-3 font-mono text-xs uppercase tracking-widest text-subtle">{t("follow")}</p>
                  <SocialLinks />
                </div>
              </aside>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>
  );
}
