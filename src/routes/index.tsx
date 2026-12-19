import { createFileRoute, Link } from "@tanstack/react-router";
import { Bike, Clock, Flame, ShoppingBag } from "lucide-react";
import logo from "@/assets/pizzology-logo.png.asset.json";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pizzology — علم البيتزا | اطلب بيتزا للمنزل" },
      {
        name: "description",
        content:
          "Pizzology — بيتزا محضّرة عند الطلب بعجينة طازجة. اطلب من المنزل ونوصلها إليك ساخنة.",
      },
      { property: "og:title", content: "Pizzology — علم البيتزا" },
      {
        property: "og:description",
        content: "اطلب بيتزاك من Pizzology أونلاين ونوصلها إلى باب بيتك.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const { t } = useI18n();

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b-4 border-foreground bg-accent">
        <div
          aria-hidden
          className="absolute -bottom-24 -left-20 size-72 rotate-12 rounded-[3rem] border-4 border-foreground bg-primary sm:size-96"
        />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-5 px-4 py-12 sm:py-20 md:gap-6 md:py-28">
          <img
            src={logo.url}
            alt="Pizzology — The Science of Pizza"
            width={1920}
            height={599}
            fetchPriority="high"
            className="h-auto w-full max-w-md"
          />
          <h1 className="max-w-2xl text-[2rem] font-black leading-tight sm:text-4xl md:text-6xl">
            {t("heroTitle")}
            <br />
            <span className="text-primary">{t("heroTitle2")}</span>
          </h1>
          <p className="max-w-xl text-base font-medium text-foreground/80 sm:text-lg">
            {t("heroDesc")}
          </p>
          <div className="grid gap-3 sm:flex sm:flex-wrap">
            <Link
              to="/menu"
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl border-2 border-foreground bg-primary px-8 text-lg font-black text-primary-foreground shadow-[4px_4px_0_0_var(--foreground)] transition-transform active:translate-x-0.5 active:translate-y-0.5 sm:text-xl"
            >
              <ShoppingBag className="size-6" />
              {t("orderNow")}
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-12 md:grid-cols-3">
        {[
          { icon: Flame, title: t("feature1Title"), desc: t("feature1Desc") },
          { icon: Bike, title: t("feature2Title"), desc: t("feature2Desc") },
          { icon: Clock, title: t("feature3Title"), desc: t("feature3Desc") },
        ].map(({ icon: Icon, title, desc }) => (
          <div key={title} className="rounded-2xl border-2 border-foreground bg-card p-6">
            <span className="flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Icon className="size-6" />
            </span>
            <h2 className="mt-4 text-lg font-bold">{title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
