import type { Metadata, Viewport } from "next";
import { Open_Sans, Poppins } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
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
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0b1a2b",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LocalBusiness", "TravelAgency"],
      "@id": `${site.url}/#business`,
      name: site.name,
      url: `${site.url}/`,
      telephone: site.phone,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Sri Ganganagar",
        addressRegion: "Rajasthan",
        addressCountry: "IN",
      },
      areaServed: [{ "@type": "City", name: "Sri Ganganagar" }],
    },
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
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
      </body>
    </html>
  );
}
