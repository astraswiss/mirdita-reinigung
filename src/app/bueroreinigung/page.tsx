import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, ShieldCheck } from "lucide-react";

import { ContactSection } from "@/components/contact-section";
import { EinsatzgebietSection } from "@/components/einsatzgebiet-section";
import { Photo } from "@/components/photo";
import { GENERIC_PHOTOS } from "@/config/images";
import { ProcessSteps } from "@/components/process-steps";
import { Reveal } from "@/components/reveal";
import { PROSE_LINK } from "@/components/service-sections";
import { ReviewsSection } from "@/components/reviews-section";
import { PHOTO_BUERO, alternatesFor } from "@/components/site-config";
import { SiteFooter } from "@/components/site-footer";
import { ServiceSchema } from "@/components/service-schema";
import { SiteHeader } from "@/components/site-header";
import { getGoogleReviews } from "@/lib/google-reviews";
import { cta } from "@/lib/analytics";

export const metadata: Metadata = {
  title: "Büroreinigung im Wallis – diskret & zuverlässig | Mirdita",
  description:
    "Diskrete Büroreinigung im Wallis ausserhalb Ihrer Geschäftszeiten — zuverlässig, nach Schweizer Standard und mit fixem Reinigungsplan.",
  alternates: alternatesFor("/bueroreinigung"),
  openGraph: {
    title: "Büroreinigung im Wallis",
    description:
      "Wir reinigen Ihre Geschäftsräume diskret ausserhalb der Öffnungszeiten — nach fixem Plan.",
    url: "/bueroreinigung",
    images: [{ url: PHOTO_BUERO, width: 1280, height: 854 }],
  },
};

const ITEMS = [
  "Arbeitsplätze, Schreibtische & Bildschirme",
  "Sanitäranlagen & Teeküchen täglich frisch",
  "Bodenpflege je nach Belag",
  "Empfang & Eingangsbereich repräsentativ",
  "Abfallentsorgung & Recycling",
  "Glasflächen, Türen & Trennwände",
];

export default async function Page() {
  const googleReviews = await getGoogleReviews();

  return (
    <div className="min-h-screen bg-brand-light text-brand-deep font-sans antialiased">
      <ServiceSchema
        name="Büroreinigung"
        description={String(metadata.description)}
        path="/bueroreinigung"
      />
      <SiteHeader />

      {/* Hero */}
      <section className="px-5 md:px-10 pt-12 md:pt-20 pb-16 md:pb-24">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-bright/10 text-brand-bright px-3 py-1.5 text-xs font-semibold tracking-wide">
              <span className="size-1.5 rounded-full bg-brand-bright" />
              Büroreinigung
            </span>
            <h1 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05] text-balance">
              Professionelle <span className="text-brand-bright">Büroreinigung</span> im Wallis.
            </h1>
            <p className="mt-6 text-lg text-brand-deep/65 max-w-xl leading-relaxed">
              Ihre Räume sind Ihre Visitenkarte. Wir reinigen Büros,{" "}
              <Link href="/praxisreinigung" className={PROSE_LINK}>
                Praxen
              </Link>{" "}
              und Geschäftsräume diskret ausserhalb Ihrer Öffnungszeiten — mit fixem Plan,
              geschultem Personal und nach Schweizer Standard.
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
                <span>Diskret ausserhalb der Geschäftszeiten</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Photo
              src={GENERIC_PHOTOS.officeReception.src}
              alt={GENERIC_PHOTOS.officeReception.alt.de}
              width={GENERIC_PHOTOS.officeReception.width}
              height={GENERIC_PHOTOS.officeReception.height}
              sizes="(min-width: 1024px) 40vw, 100vw"
              priority
              className="aspect-[4/5] w-full rounded-[28px] shadow-[0_30px_60px_-30px_rgba(0,21,63,0.35)]"
              objectPosition="object-center"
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
              Das gehört zur Büroreinigung
            </h2>
            <p className="mt-4 text-brand-deep/65 leading-relaxed max-w-2xl">
              Wir übernehmen die Reinigung Ihrer Geschäftsräume nach einem festen, mit Ihnen
              abgestimmten Plan — diskret, zuverlässig und ohne dass Ihr Betrieb gestört wird.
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

      <ProcessSteps title="In vier Schritten zum sauberen Büro" />

      <ReviewsSection googleReviews={googleReviews} />

      <EinsatzgebietSection />

      <ContactSection
        title="Saubere Räume, zufriedene Mitarbeitende."
        intro="Erhalten Sie eine kostenlose Offerte für ein Reinigungsabo, das zu Ihrem Betrieb und Ihren Öffnungszeiten passt."
        defaultType="Büroreinigung"
      />

      <SiteFooter />
    </div>
  );
}
