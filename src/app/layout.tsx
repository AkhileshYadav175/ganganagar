import type { Metadata, Viewport } from "next";
import { Open_Sans, Poppins } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import { isReal, site } from "@/lib/site";
import { ogImage } from "@/lib/seo";
import Analytics from "@/components/motion/Analytics";
import EnquiryProvider from "@/components/enquiry/EnquiryProvider";
import SmoothScroll from "@/components/motion/SmoothScroll";
import ScrollAnimations from "@/components/motion/ScrollAnimations";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MobileBar from "@/components/layout/MobileBar";

// Body text: Open Sans. Headings: Poppins. Plain, readable fonts that most
// Indian business sites use, instead of the trendy sans + italic serif pair.
const body = Open_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const heading = Poppins({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const description =
  "Taxi service in Sri Ganganagar for Delhi Airport drops, outstation trips, pilgrimages and weddings. Cars to 26-seaters. Call or WhatsApp for a quote.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Taxi & Tour Service in Sri Ganganagar | Delhi Airport Cabs",
    template: "%s",
  },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    title: "Sri Ganganagar Taxi, Tours & Delhi Airport Transfers",
    description,
    url: "/",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sri Ganganagar Taxi, Tours & Delhi Airport Transfers",
    description,
    images: [ogImage.url],
  },
};

export const viewport: Viewport = {
  themeColor: "#0b1a2b",
  width: "device-width",
  initialScale: 1,
};

// Site-wide business schema (18-Technical-SEO-Checklist §9.1). Details that
// are still placeholders in src/lib/site.ts are left out, never published.
const business: Record<string, unknown> = {
  "@type": ["LocalBusiness", "TravelAgency"],
  "@id": `${site.url}/#business`,
  name: site.name,
  alternateName: ["Ganganagar Tour & Travels", "Ganganagar Tours"],
  url: `${site.url}/`,
  logo: `${site.url}/logo.png`,
  image: `${site.url}${ogImage.url}`,
  description,
  address: {
    "@type": "PostalAddress",
    ...(site.streetAddress ? { streetAddress: site.streetAddress } : {}),
    addressLocality: "Sri Ganganagar",
    addressRegion: "Rajasthan",
    ...(site.postalCode ? { postalCode: site.postalCode } : {}),
    addressCountry: "IN",
  },
  areaServed: [{ "@type": "City", name: "Sri Ganganagar" }],
  ...(isReal(site.phone) ? { telephone: site.phone } : {}),
  ...(isReal(site.email) ? { email: site.email } : {}),
  ...(site.geo ? { geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng } } : {}),
  ...(site.openingHours
    ? {
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
            opens: site.openingHours.opens,
            closes: site.openingHours.closes,
          },
        ],
      }
    : {}),
  ...(site.sameAs.length ? { sameAs: site.sameAs } : {}),
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    business,
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: `${site.url}/`,
      name: site.name,
      publisher: { "@id": `${site.url}/#business` },
      inLanguage: "en-IN",
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${body.variable} ${heading.variable}`} suppressHydrationWarning>
      <head>
        {/* Marks JS as running before paint, so reveal animations never flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');setTimeout(function(){if(!window.__gsapReady)document.documentElement.classList.remove('js')},4000)",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {site.gtmId && (
          <Script id="gtm" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${site.gtmId}');`}
          </Script>
        )}
      </head>
      <body>
        <EnquiryProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <MobileBar />
        </EnquiryProvider>
        <SmoothScroll />
        <ScrollAnimations />
        <Analytics />
      </body>
    </html>
  );
}
