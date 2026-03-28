import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import dynamic from "next/dynamic";
import SectionTitle from "@/components/ui/SectionTitle";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { Mail } from "lucide-react";
import SocialLinks from "@/components/ui/SocialLinks";

const ContactForm = dynamic(() => import("@/components/ui/ContactForm"));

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
      <div className="fixed inset-0 pointer-events-none z-0" style={{ background: "radial-gradient(ellipse 55% 45% at 50% 20%, rgba(59,130,246,0.06) 0%, transparent 70%)" }} />

      <section className="relative z-10 py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <SectionTitle title={t("title")} subtitle={t("subtitle")} />

          <div className="grid md:grid-cols-2 gap-8">

            <AnimatedSection>
              <div className="rounded-2xl p-8 h-full flex flex-col justify-between" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <div>
                  <h3 className="text-base font-bold uppercase mb-4" style={{ letterSpacing: "0.18em", color: "#3b82f6" }}>
                    {t("info_title")}
                  </h3>
                  <p className="text-sm leading-relaxed mb-8" style={{ color: "rgba(255,255,255,0.35)" }}>
                    {t("info_desc")}
                  </p>

                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg flex items-center justify-center" style={{ background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.15)", }}>
                      <Mail size={16} style={{ color: "#3b82f6" }} />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase" style={{ letterSpacing: "0.15em", color: "rgba(255,255,255,0.25)" }}>
                        {t("email_me")}
                      </p>
                      <p className="text-sm font-medium" style={{ color: "rgba(255,255,255,0.7)" }}>
                        alex@tect.host
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                  <p className="text-[11px] font-bold uppercase mb-4"
                    style={{ letterSpacing: "0.15em", color: "rgba(255,255,255,0.25)" }}>
                    {t("follow")}
                  </p>
                  <SocialLinks />
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={150}>
              <div className="rounded-2xl p-8" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", }}>
                <ContactForm
                  labels={{
                    name_label: t("name_label"),
                    name_placeholder: t("name_placeholder"),
                    email_label: t("email_label"),
                    email_placeholder: t("email_placeholder"),
                    message_label: t("message_label"),
                    message_placeholder: t("message_placeholder"),
                    send: t("send"),
                    sending: t("sending"),
                    success: t("success"),
                    error: t("error"),
                  }}
                />
              </div>
            </AnimatedSection>

          </div>
        </div>
      </section>
    </div>
  );
}