import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import { hotel } from "@/lib/content";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jost",
  display: "swap",
});

const title = "Hotel Loanda — Hotelaria de excelência no coração de Luanda";
const description =
  "Hotel de 3 estrelas no centro histórico de Luanda, a dois passos da Igreja da Sagrada Família. 40 quartos, restaurante panorâmico, snack bar, sala de eventos e serviço 24 horas.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.loanda-hotel.ao"),
  title: {
    default: title,
    template: "%s · Hotel Loanda",
  },
  description,
  applicationName: "Hotel Loanda",
  keywords: [
    "Hotel Loanda",
    "hotel Luanda",
    "hotel Ingombota",
    "hotel centro de Luanda",
    "reservar hotel Luanda",
    "restaurante Luanda",
    "Suite Nupcial Luanda",
  ],
  authors: [{ name: "Hotel Loanda" }],
  creator: "Hotel Loanda",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_AO",
    alternateLocale: ["en_US"],
    url: "/",
    siteName: "Hotel Loanda",
    title,
    description,
    images: [
      {
        url: "/images/hero-exterior.webp",
        width: 1546,
        height: 1017,
        alt: "Fachada do Hotel Loanda em Luanda",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/hero-exterior.webp"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#08080a" },
    { media: "(prefers-color-scheme: light)", color: "#f7f3ec" },
  ],
  colorScheme: "light dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Hotel",
  name: hotel.name,
  description,
  url: "https://www.loanda-hotel.ao",
  image: "https://www.loanda-hotel.ao/images/hero-exterior.webp",
  telephone: hotel.phones[0],
  email: hotel.emails.booking,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rua Joaquim Kapango, n.º 83, Ingombota",
    addressLocality: "Luanda",
    addressRegion: "Luanda",
    addressCountry: "AO",
  },
  hasMap: hotel.maps,
  starRating: { "@type": "Rating", ratingValue: "3" },
  numberOfRooms: hotel.rooms,
  checkinTime: hotel.checkIn,
  checkoutTime: hotel.checkOut,
  priceRange: "Kz 89.772 – Kz 438.585",
  currenciesAccepted: "AOA",
  sameAs: [
    hotel.socials.facebook,
    hotel.socials.instagram,
    hotel.socials.x,
    hotel.socials.tiktok,
  ],
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Free Wi-Fi", value: true },
    { "@type": "LocationFeatureSpecification", name: "Restaurant", value: true },
    { "@type": "LocationFeatureSpecification", name: "Snack bar", value: true },
    { "@type": "LocationFeatureSpecification", name: "Event hall", value: true },
    { "@type": "LocationFeatureSpecification", name: "Valet parking", value: true },
    {
      "@type": "LocationFeatureSpecification",
      name: "Airport transfer",
      value: true,
    },
    {
      "@type": "LocationFeatureSpecification",
      name: "24-hour front desk",
      value: true,
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-AO"
      suppressHydrationWarning
      className={`${cormorant.variable} ${jost.variable} antialiased`}
    >
      <body className="min-h-screen bg-ink text-ivory">
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var k='loanda-theme';var t=localStorage.getItem(k);if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';}document.documentElement.setAttribute('data-theme',t);document.documentElement.style.colorScheme=t;}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
