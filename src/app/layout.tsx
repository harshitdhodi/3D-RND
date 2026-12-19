import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import GlobalCursor from "@/components/GlobalCursor";
import ExtensionHydrationSuppressor from "@/components/ExtensionHydrationSuppressor";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import { getFooterInfo } from "@/lib/getFooterInfo";
import { getCanonicalUrl, getSiteUrl } from "@/lib/siteUrl";
import WhatsAppButton from "@/components/WhatsAppButton";
import TalkToButton from "@/components/TalkToButton";
import { getContactInfo } from "@/lib/getContactInfo";
import "./globals.css";

const plusJakarta = localFont({
  src: "../../public/fonts/plus-jakarta-sans-variable.woff2",
  variable: "--font-jakarta",
  display: "swap",
});

const geistMono = localFont({
  src: "../../public/fonts/geist-mono.woff2",
  variable: "--font-geist-mono",
  display: "swap",
});

const bebasNeue = localFont({
  src: "../../public/fonts/bebas-neue.woff2",
  variable: "--font-bebas",
  display: "swap",
});

const syne = localFont({
  src: "../../public/fonts/syne-variable.woff2",
  variable: "--font-syne",
  display: "swap",
});

const archia = localFont({
  src: [
    {
      path: "../../public/fonts/archia/archia-thin-webfont.woff2",
      weight: "100",
      style: "normal",
    },
    {
      path: "../../public/fonts/archia/archia-light-webfont.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/archia/archia-regular-webfont.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/archia/archia-medium-webfont.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/archia/archia-semibold-webfont.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/archia/archia-bold-webfont.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-archia-local",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const footerInfo = await getFooterInfo();
  const faviconUrl = footerInfo.favicon || "/favicon.png";

  return {
  metadataBase: getSiteUrl(),
  title: {
    default:
      "RND Technosoft | Digital Agency — Web Development, Marketing, Branding & Media",
    template: "%s",
  },
  description:
    "RND Technosoft is a full-service digital agency offering custom web development, mobile app development, custom software, e-commerce, SEO, digital marketing, branding, design and media production services to help businesses grow online.",
  authors: [{ name: "RND Technosoft" }],
  creator: "RND Technosoft",
  publisher: "RND Technosoft",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: faviconUrl,
    shortcut: faviconUrl,
    apple: faviconUrl,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title:
      "RND Technosoft | Digital Agency — Web Development, Marketing, Branding & Media",
    description:
      "RND Technosoft builds powerful digital experiences with custom web development, mobile apps, digital marketing, SEO, branding, design and media production services.",
    url: getCanonicalUrl("/"),
    siteName: "RND Technosoft",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/rnd-technosoft-og.jpg",
        width: 1200,
        height: 630,
        alt: "RND Technosoft — Digital Growth Partner",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "RND Technosoft | Digital Agency — Web, Marketing, Branding & Media",
    description:
      "Custom web development, mobile apps, digital marketing, SEO, branding, design and media production services by RND Technosoft.",
    images: ["/images/rnd-technosoft-og.jpg"],
  },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const contactInfo = await getContactInfo();
  const siteUrl = getSiteUrl();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "RND Technosoft",
        url: siteUrl,
        logo: `${siteUrl}/rnd_logo.webp`,
        contactPoint: {
          "@type": "ContactPoint",
          telephone: contactInfo.phone || "+91-730 494 5823",
          email: contactInfo.email || "bdm@rndtechnosoft.com",
          contactType: "customer service",
          areaServed: "IN",
          availableLanguage: ["English", "Hindi", "Gujarati"],
        },
      },
      {
        "@type": "ProfessionalService",
        "@id": `${siteUrl}/#localbusiness`,
        name: "RND Technosoft",
        url: siteUrl,
        image: `${siteUrl}/images/nebula_cloud_os_3d.jpg`,
        telephone: contactInfo.phone || "+91-730 494 5823",
        email: contactInfo.email || "bdm@rndtechnosoft.com",
        address: {
          "@type": "PostalAddress",
          streetAddress:
            contactInfo.address ||
            "3rd Floor, Sapphire, Daman Rd, above Axis Bank, Daulat Nagar, Chala",
          addressLocality: "Vapi",
          addressRegion: "GJ",
          postalCode: "396191",
          addressCountry: "IN",
        },
        openingHours: contactInfo.working_hours || "Mo-Fr 09:00-18:00",
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "RND Technosoft",
        publisher: {
          "@id": `${siteUrl}/#organization`,
        },
      },
    ],
  };

  return (
    <html
      lang="en-IN"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${geistMono.variable} ${bebasNeue.variable} ${syne.variable} ${archia.variable} scroll-smooth dark`}
    >
      <body suppressHydrationWarning className="min-h-screen bg-[#050608] text-white antialiased font-[family-name:var(--font-jakarta)] selection:bg-[#FFD400] selection:text-black">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ExtensionHydrationSuppressor />
        <AnalyticsTracker />
        <GlobalCursor />
        <WhatsAppButton phoneNumber={contactInfo.whatsapp} />
        <TalkToButton email="ravi@rndtechnosoft.com" />
        {children}
      </body>
    </html>
  );
}
