import { OBERWALLIS_JSON_LD, PROVIDER_JSON_LD } from "@/components/site-config";
import { BUSINESS } from "@/config/site";

/**
 * Service schema for a French service page. `provider` points at the global
 * LocalBusiness entity (by `@id`) that the root layout injects on every route.
 */
export function FrServiceSchema({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType: name,
    inLanguage: "fr-CH",
    url: `${BUSINESS.url}${path}`,
    areaServed: OBERWALLIS_JSON_LD,
    provider: PROVIDER_JSON_LD,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
