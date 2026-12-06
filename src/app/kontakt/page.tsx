import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { ContactSection } from "@/components/contact-section";
import { SERVICE_AREA_DE } from "@/components/site-config";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { OG_DEFAULT } from "@/config/images";
import { ADDRESS_LINE, BUSINESS, WHATSAPP_URL } from "@/config/site";
import { cta } from "@/lib/analytics";

const DESCRIPTION =
  "Kontakt zu Mirdita Reinigung in Naters: Telefon, WhatsApp, E-Mail oder Formular. Kostenlose Offerte nach Besichtigung vor Ort – im ganzen Oberwallis.";

export const metadata: Metadata = {
  title: "Kontakt & Offerte – Mirdita Reinigung, Naters",
  description: DESCRIPTION,
  // German only: no French counterpart, so no hreflang alternates.
  alternates: { canonical: "/kontakt" },
  openGraph: {
    title: "Kontakt & Offerte – Mirdita Reinigung, Naters",
    description: DESCRIPTION,
    url: "/kontakt",
    images: [OG_DEFAULT.de],
  },
};

const CHANNELS = [
  {
    icon: Phone,
    label: "Telefon",
    value: BUSINESS.phone,
    href: BUSINESS.phoneHref,
    tracking: cta("phone_hero", "hero"),
    external: false,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: BUSINESS.phone,
    href: WHATSAPP_URL,
    tracking: undefined,
    external: true,
  },
  {
    icon: Mail,
    label: "E-Mail",
    value: BUSINESS.email,
    href: `mailto:${BUSINESS.email}`,
    tracking: undefined,
    external: false,
  },
  {
    icon: MapPin,
    label: "Adresse · Google Maps",
    value: ADDRESS_LINE,
    href: BUSINESS.mapsUrl,
    tracking: undefined,
    external: true,
  },
];

export default function Page() {
  return (
    <div className="min-h-screen bg-brand-light text-brand-deep font-sans antialiased">
      <SiteHeader />

      <section className="px-5 md:px-10 pt-12 md:pt-20 pb-4">
        <div className="max-w-7xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-bright/10 text-brand-bright px-3 py-1.5 text-xs font-semibold tracking-wide">
            <span className="size-1.5 rounded-full bg-brand-bright" />
            {BUSINESS.name}, {BUSINESS.locality}
          </span>
          <h1 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05] text-balance">
            Kontakt & kostenlose Offerte
          </h1>
          <p className="mt-6 text-lg text-brand-deep/65 max-w-2xl leading-relaxed">
            Rufen Sie an, schreiben Sie uns per WhatsApp oder E-Mail – oder senden Sie Ihre Anfrage
            über das Formular. Wir besichtigen das Objekt vor Ort und erstellen Ihnen eine
            kostenlose Offerte zum Fixpreis.
          </p>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CHANNELS.map(({ icon: Icon, label, value, href, tracking, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...tracking}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="flex h-full items-center gap-4 rounded-2xl bg-white border border-brand-deep/5 p-5 hover:border-brand-bright/50 transition-colors"
                >
                  <span className="size-11 rounded-xl bg-brand-bright/10 text-brand-bright grid place-items-center shrink-0">
                    <Icon className="size-5" />
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span className="text-[11px] uppercase tracking-widest text-brand-deep/50">
                      {label}
                    </span>
                    <span className="font-semibold break-words">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactSection />

      <section className="px-5 md:px-10 pb-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
            Einsatzgebiet: Oberwallis
          </h2>
          <p className="mt-4 text-brand-deep/70 leading-relaxed max-w-3xl">
            Unser Sitz ist an der {ADDRESS_LINE}. Von hier aus reinigen wir für Firmen, Verwaltungen
            und Privathaushalte im Oberwallis.
          </p>
          <ul className="mt-6 flex flex-wrap gap-3">
            {SERVICE_AREA_DE.map((city) => (
              <li key={city.href}>
                <Link
                  href={city.href}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white border border-brand-bright/30 px-4 py-2 text-sm font-semibold text-brand-deep hover:border-brand-bright hover:text-brand-bright transition-colors"
                >
                  <MapPin className="size-3.5 text-brand-bright shrink-0" />
                  Reinigung {city.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
