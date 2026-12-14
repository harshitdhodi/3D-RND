import type { Metadata } from "next";
import { getCanonicalUrl } from "@/lib/siteUrl";

const CATEGORY_SEO: Record<
  string,
  { title: string; description: string }
> = {
  "Website & Web Application Projects": {
    title: "Web Development Portfolio | RND Technosoft",
    description:
      "Explore RND Technosoft's web development and web application projects — custom websites, enterprise portals and SaaS platforms built with modern technologies for performance and scalability.",
  },
  "Mobile App Projects": {
    title: "Mobile App Development Portfolio | RND Technosoft",
    description:
      "Explore RND Technosoft's mobile application projects — native iOS, Android and cross-platform apps built with intuitive interfaces, robust architecture and seamless user experiences.",
  },
  "Digital Marketing Projects": {
    title: "Digital Marketing Portfolio | RND Technosoft",
    description:
      "Explore RND Technosoft's digital marketing campaigns — SEO strategies, PPC campaigns, social media marketing and growth-driven campaigns delivering measurable results for businesses.",
  },
  "Branding & Graphic Design": {
    title: "Branding & Design Portfolio | RND Technosoft",
    description:
      "Explore RND Technosoft's branding and graphic design projects — brand identities, logo design, visual systems and creative collateral that build memorable brand presence.",
  },
  "Videography & Photography": {
    title: "Videography & Photography Portfolio | RND Technosoft",
    description:
      "Explore RND Technosoft's videography and photography projects — commercial videos, brand films, product photography and creative visual storytelling that elevates brands.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug?: string; category?: string }>;
}): Promise<Metadata> {
  const resolved = await params;
  const slug = resolved?.slug || resolved?.category || "";
  const seo = CATEGORY_SEO[slug];

  if (seo) {
    const pageUrl = getCanonicalUrl(`/portfolio/${encodeURIComponent(slug)}`);
    return {
      title: seo.title,
      description: seo.description,
      alternates: {
        canonical: pageUrl,
      },
      openGraph: {
        title: seo.title,
        description: seo.description,
        url: pageUrl,
        siteName: "RND Technosoft",
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title: seo.title,
        description: seo.description,
      },
    };
  }

  // Format clean title from slug
  const formattedTitle = slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  const pageUrl = getCanonicalUrl(`/portfolio/${encodeURIComponent(slug)}`);

  return {
    title: `${formattedTitle} | RND Technosoft Portfolio`,
    description: `Explore ${formattedTitle} delivered by RND Technosoft — engineered for performance, scale, and enterprise impact.`,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: `${formattedTitle} | RND Technosoft Portfolio`,
      description: `Explore ${formattedTitle} delivered by RND Technosoft.`,
      url: pageUrl,
      siteName: "RND Technosoft",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${formattedTitle} | RND Technosoft Portfolio`,
      description: `Explore ${formattedTitle} delivered by RND Technosoft.`,
    },
  };
}

export default function PortfolioCategoryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
