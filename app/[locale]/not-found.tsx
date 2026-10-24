import { useTranslations } from "next-intl";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("notfound");

  return (
    <section className="flex min-h-svh items-center px-4 pt-24 sm:px-6">
      <div className="mx-auto w-full max-w-6xl">
        <p className="animate-rise font-mono text-xs uppercase tracking-widest text-muted motion-reduce:animate-none">404</p>
        <h1 className="mt-4 max-w-[680px] bg-linear-to-r from-[#fbf7f0] to-[#9c9384] bg-clip-text pb-2 text-5xl font-semibold tracking-tight text-transparent">
          {t("title")}
        </h1>
        <p className="mt-4 text-lg text-muted">{t("desc")}</p>
        <Link href="/" className="btn btn-primary group mt-10">
          <ArrowLeft size={16} className="transition-transform duration-700 ease-fluid group-hover:-translate-x-1" />
          {t("back")}
        </Link>
      </div>
    </section>
  );
}
