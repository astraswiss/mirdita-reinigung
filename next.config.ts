import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Permanent redirects, always direct (never chained). Carpet, upholstery and
  // mattress cleaning are no longer offered: their former service pages go to
  // the services overview.
  async redirects() {
    return [
      { source: "/teppichreinigung", destination: "/#leistungen", statusCode: 301 },
      { source: "/fr/nettoyage-tapis-valais", destination: "/fr#leistungen", statusCode: 301 },
      // URLs of the previous website that are still indexed or linked.
      { source: "/ueberuns", destination: "/ueber-uns", statusCode: 301 },
      { source: "/unterhaltungsreinigung", destination: "/unterhaltsreinigung", statusCode: 301 },
      { source: "/spezialreinigung", destination: "/grundreinigung", statusCode: 301 },
      { source: "/dienstleistungen", destination: "/#leistungen", statusCode: 301 },
      { source: "/blog", destination: "/", statusCode: 301 },
      { source: "/blog/:path*", destination: "/", statusCode: 301 },
    ];
  },
};

export default nextConfig;
