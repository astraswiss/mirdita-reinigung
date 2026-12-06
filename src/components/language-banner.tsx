"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";

const COOKIE = "mirdita_lang";

function rememberLang(lang: "de" | "fr") {
  document.cookie = `${COOKIE}=${lang}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
}

/** True when the browser lists French before German (or without German). */
function prefersFrench(languages: readonly string[]): boolean {
  for (const tag of languages) {
    const lang = tag.toLowerCase();
    if (lang.startsWith("fr")) return true;
    if (lang.startsWith("de")) return false;
  }
  return false;
}

/**
 * Discreet hint on the German homepage that a French version exists. Replaces
 * the former automatic redirect to /fr: nobody is moved to another URL, so
 * visitors and crawlers always get the page they asked for. Shown only to
 * browsers that prefer French and have not chosen a language yet; the choice
 * (following the link, closing the banner or using the DE/FR switcher) is
 * stored in the `mirdita_lang` cookie and the banner stays away afterwards.
 */
export function LanguageBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (document.cookie.split("; ").some((c) => c.startsWith(`${COOKIE}=`))) return;
    setVisible(prefersFrench(navigator.languages ?? [navigator.language]));
  }, []);

  if (!visible) return null;

  return (
    <div
      lang="fr"
      role="region"
      aria-label="Choix de la langue"
      className="fixed bottom-5 left-5 right-24 z-40 flex items-center gap-3 rounded-2xl border border-brand-deep/10 bg-white py-3 pl-4 pr-2 text-sm shadow-lg shadow-black/10 sm:right-auto md:bottom-6 md:left-6"
    >
      <Link
        href="/fr"
        hrefLang="fr"
        onClick={() => rememberLang("fr")}
        className="font-semibold text-brand-deep underline decoration-brand-bright/40 underline-offset-2 hover:text-brand-bright"
      >
        Version française disponible
      </Link>
      <button
        type="button"
        aria-label="Fermer"
        onClick={() => {
          rememberLang("de");
          setVisible(false);
        }}
        className="grid size-8 shrink-0 place-items-center rounded-full text-brand-deep/50 hover:bg-brand-deep/5 hover:text-brand-deep"
      >
        <X className="size-4" />
      </button>
    </div>
  );
}
