import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, ShieldCheck } from "lucide-react";

import { ContactSection } from "@/components/contact-section";
import { EinsatzgebietSection } from "@/components/einsatzgebiet-section";
import { Photo } from "@/components/photo";
import { ProcessSteps } from "@/components/process-steps";
import { Reveal } from "@/components/reveal";
import { ReviewsSection } from "@/components/reviews-section";
import { PHOTO_HERO, alternatesFor } from "@/components/site-config";
import { SiteFooter } from "@/components/site-footer";
import { ServiceSchema } from "@/components/service-schema";
import { SiteHeader } from "@/components/site-header";
import { getGoogleReviews } from "@/lib/google-reviews";
import { cta } from "@/lib/analytics";

export const metadata: Metadata = {
  title: "Hauswartung & Liegenschaftsunterhalt im Wallis | Mirdita",
  description:
    "Hauswartung im Wallis für Verwaltungen und Eigentümerschaften: Treppenhaus, Eingänge, Tiefgaragen und Umgebung im festen Reinigungsabo.",
  alternates: alternatesFor("/hauswartung"),
  openGraph: {
    title: "Hauswartung & Liegenschaftsunterhalt im Wallis",
    description: "Wir übernehmen die laufende Reinigung Ihrer Liegenschaft nach einem fixen Plan.",
    url: "/hauswartung",
    images: [{ url: PHOTO_HERO, width: 1200, height: 1600 }],
  },
};

const ITEMS = [
  "Treppenhaus & Gemeinschaftsräume",
  "Hauseingänge & Briefkastenanlagen",
  "Tiefgaragen, Keller & Veloräume",
  "Glasflächen & Fenster der Gemeinschaftsbereiche",
  "Umgebungspflege nach Absprache",
  "Feste Taktung: wöchentlich, zweiwöchentlich oder monatlich",
];

export default async function Page() {
  const googleReviews = await getGoogleReviews();

  return (
    <div className="min-h-screen bg-brand-light text-brand-deep font-sans antialiased">
      <ServiceSchema
        name="Hauswartung"
        description={String(metadata.description)}
        path="/hauswartung"
      />
      <SiteHeader />

      {/* Hero */}
      <section className="px-5 md:px-10 pt-12 md:pt-20 pb-16 md:pb-24">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-bright/10 text-brand-bright px-3 py-1.5 text-xs font-semibold tracking-wide">
              <span className="size-1.5 rounded-full bg-brand-bright" />
              Hauswartung
            </span>
            <h1 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05] text-balance">
              Hauswartung & <span className="text-brand-bright">Liegenschaftsunterhalt</span> im
              Wallis.
            </h1>
            <p className="mt-6 text-lg text-brand-deep/65 max-w-xl leading-relaxed">
              Für Verwaltungen, Stockwerkeigentümer und private Vermieter übernehmen wir die
              laufende Reinigung Ihrer Liegenschaft. Ein fester Ansprechpartner, ein fixer Plan —
              Ihr Gebäude bleibt jederzeit gepflegt und einladend.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="#kontakt"
                {...cta("offerte_hero", "hero")}
                className="inline-flex items-center gap-2 bg-brand-deep text-white rounded-full px-6 py-3.5 font-semibold hover:bg-brand-deep/90 transition-all"
              >
                Kostenlose Offerte
                <ArrowRight className="size-4" />
              </Link>
              <a
                href="#leistungen"
                {...cta("leistungen_hero", "hero")}
                className="inline-flex items-center gap-2 bg-white text-brand-deep rounded-full px-6 py-3.5 font-semibold border border-brand-deep/10 hover:border-brand-deep/30 transition-all"
              >
                Was ist enthalten?
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-brand-deep/70">
              <div className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-brand-bright" />
                <span>Fixer Plan, fester Ansprechpartner</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Photo
              src={PHOTO_HERO}
              alt="Mirdita Mitarbeiter reinigt im Rahmen der Hauswartung eine grosse Glasfront"
              sizes="(min-width: 1024px) 40vw, 100vw"
              priority
              className="aspect-[4/5] w-full rounded-[28px] shadow-[0_30px_60px_-30px_rgba(0,21,63,0.35)]"
              objectPosition="object-top"
            />
          </div>
        </div>
      </section>

      {/* Was ist enthalten */}
      <section className="px-5 md:px-10 py-20">
        <div id="leistungen" className="max-w-7xl mx-auto scroll-mt-20">
          <Reveal className="rounded-[28px] bg-white border border-brand-deep/5 p-8 md:p-12">
            <span className="text-xs font-bold tracking-[0.18em] uppercase text-brand-bright">
              Was ist enthalten
            </span>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight">
              Das gehört zur Hauswartung
            </h2>
            <p className="mt-4 text-brand-deep/65 leading-relaxed max-w-2xl">
              Wir übernehmen die wiederkehrende Reinigung Ihrer Gemeinschaftsbereiche nach einem
              fixen, mit der Verwaltung abgestimmten Plan — verlässlich, dokumentiert und ohne
              Aufwand für Sie.
            </p>
            <ul className="mt-8 grid sm:grid-cols-2 gap-4">
              {ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm">
                  <span className="size-5 rounded-full bg-brand-bright/15 text-brand-bright grid place-items-center shrink-0 mt-0.5">
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                  <span className="text-brand-deep/85">{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <ProcessSteps title="In vier Schritten zum Wartungsabo" />

      <ReviewsSection googleReviews={googleReviews} />

      <EinsatzgebietSection />

      <ContactSection
        title="Ein Anruf, ein Plan, dauerhaft saubere Liegenschaft."
        intro="Fordern Sie eine kostenlose Offerte für ein Hauswartungsabo an — wir richten uns nach Grösse und Bedürfnissen Ihrer Liegenschaft."
        defaultType="Hauswartung"
      />

      <SiteFooter />
    </div>
  );
}
