import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import localFont from "next/font/local";

import { PlausibleScript } from "@/components/analytics/PlausibleScript";
import { buildRestaurantJsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site";

import "./globals.css";

const fraunces = localFont({
  src: "../../public/fonts/Fraunces.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-display-google",
});

const jakarta = localFont({
  src: "../../public/fonts/PlusJakartaSans.woff2",
  weight: "200 800",
  display: "swap",
  variable: "--font-sans-google",
});

export const metadata = buildMetadata();

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const restaurantJsonLd = buildRestaurantJsonLd();
  return (
    <html lang={SITE_CONFIG.language} className={`${fraunces.variable} ${jakarta.variable}`}>
      <body className="min-h-screen antialiased">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd) }}
        />
        <Analytics />
        <SpeedInsights />
        <PlausibleScript />
      </body>
    </html>
  );
}
