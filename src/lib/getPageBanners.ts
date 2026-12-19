export interface PageBannerItem {
  id?: string;
  section_name: string;
  title: string;
  image: string;
  breadcrumb?: string;
  altname?: string;
  imgtitle?: string;
}

export const DEFAULT_PAGE_BANNERS: Record<string, PageBannerItem> = {
  "about-us": {
    section_name: "about-us",
    title: "ABOUT RND",
    image: "/NewBanner/about.png",
    breadcrumb: "ABOUT US",
    altname: "About RnD Technosoft Banner",
    imgtitle: "About RnD Technosoft",
  },
  "team-culture": {
    section_name: "team-culture",
    title: "TEAM & CULTURE",
    image: "/banner.png",
    breadcrumb: "TEAM & CULTURE",
    altname: "RnD Technosoft Team & Culture Banner",
    imgtitle: "Team & Culture",
  },
  services: {
    section_name: "services",
    title: "INTEGRATED CAPABILITIES",
    image: "/NewBanner/service.png",
    breadcrumb: "SERVICES",
    altname: "RnD Technosoft Services Banner",
    imgtitle: "Integrated Capabilities",
  },
  "service-category": {
    section_name: "service-category",
    title: "INTEGRATED CAPABILITIES",
    image: "/NewBanner/service.png",
    breadcrumb: "SERVICES",
    altname: "RnD Technosoft Service Category Banner",
    imgtitle: "Service Capabilities",
  },
  portfolio: {
    section_name: "portfolio",
    title: "PORTFOLIO ARCHIVE",
    image: "/NewBanner/protfolio page banner.png",
    breadcrumb: "PORTFOLIO",
    altname: "RnD Technosoft Portfolio Archive Banner",
    imgtitle: "Portfolio Archive",
  },
  industries: {
    section_name: "industries",
    title: "INDUSTRIES WE SERVE",
    image: "/NewBanner/Industry page banner.png",
    breadcrumb: "INDUSTRIES",
    altname: "RnD Technosoft Industries Banner",
    imgtitle: "Industries We Serve",
  },
  insights: {
    section_name: "insights",
    title: "ENGINEERING INSIGHTS",
    image: "/NewBanner/blogs banner.png",
    breadcrumb: "INSIGHTS",
    altname: "Engineering Insights Header Banner",
    imgtitle: "RnD Technosoft Engineering Insights Banner",
  },
  career: {
    section_name: "career",
    title: "CAREER OPPORTUNITIES",
    image: "/banner/career.png",
    breadcrumb: "CAREERS",
    altname: "RnD Technosoft Career Opportunities Banner",
    imgtitle: "Career Opportunities",
  },
  "contact-us": {
    section_name: "contact-us",
    title: "GET IN TOUCH",
    image: "/NewBanner/contactus.png",
    breadcrumb: "CONTACT US",
    altname: "Contact RnD Technosoft Banner",
    imgtitle: "Get In Touch",
  },
  "thank-you": {
    section_name: "thank-you",
    title: "THANK YOU",
    image: "/NewBanner/contactus.png",
    breadcrumb: "THANK YOU",
    altname: "Thank You Page Banner",
    imgtitle: "Thank You",
  },
  "privacy-policy": {
    section_name: "privacy-policy",
    title: "PRIVACY POLICY",
    image: "/banner/legal.png",
    breadcrumb: "PRIVACY POLICY",
    altname: "Privacy Policy Banner",
    imgtitle: "Privacy Policy",
  },
  "terms-of-service": {
    section_name: "terms-of-service",
    title: "TERMS OF SERVICE",
    image: "/banner/legal.png",
    breadcrumb: "TERMS OF SERVICE",
    altname: "Terms of Service Banner",
    imgtitle: "Terms of Service",
  },
  "cookies-policy": {
    section_name: "cookies-policy",
    title: "COOKIES POLICY",
    image: "/banner/legal.png",
    breadcrumb: "COOKIES POLICY",
    altname: "Cookies Policy Banner",
    imgtitle: "Cookies Policy",
  },
};

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3058";

function resolveBannerImageUrl(path?: string): string | undefined {
  if (!path || path.trim() === "") return undefined;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  if (path.startsWith("/uploads/")) return `${API_BASE_URL}${path}`;
  return path;
}

const ROUTE_TO_SECTION: Record<string, string> = {
  "/about-us": "about-us",
  "/about-us/team-culture": "team-culture",
  "/services": "services",
  "/portfolio": "portfolio",
  "/industries": "industries",
  "/insights": "insights",
  "/career": "career",
  "/contact-us": "contact-us",
  "/thank-you": "thank-you",
  "/privacy-policy": "privacy-policy",
  "/terms-of-service": "terms-of-service",
  "/cookies-policy": "cookies-policy",
  "/technology-solution": "service-category",
  "/digital-marketing": "service-category",
  "/branding-design": "service-category",
  "/media-production": "service-category",
};

export function resolveBannerSectionFromPath(
  pathname?: string | null
): string | null {
  if (!pathname) return null;
  const normalized = pathname.replace(/\/+$/, "") || "/";
  return ROUTE_TO_SECTION[normalized] || null;
}

let cachedBannersPromise: Promise<Record<string, PageBannerItem>> | null = null;
let cachedAt = 0;
const CACHE_TTL_MS = 10_000;

export async function getPageBanners(): Promise<
  Record<string, PageBannerItem>
> {
  const now = Date.now();
  if (cachedBannersPromise && now - cachedAt < CACHE_TTL_MS) {
    return cachedBannersPromise;
  }

  cachedAt = now;
  cachedBannersPromise = (async () => {
    const merged: Record<string, PageBannerItem> = { ...DEFAULT_PAGE_BANNERS };
    try {
      const res = await fetch(`${API_BASE_URL}/api/data/page_banners?limit=100`, {
        cache: "no-store",
      });
      if (!res.ok) return merged;

      const json = await res.json();
      const list: any[] = Array.isArray(json?.data) ? json.data : [];

      for (const doc of list) {
        const key = (doc.section_name || "").trim().toLowerCase();
        if (!key) continue;
        const fallback = DEFAULT_PAGE_BANNERS[key];
        merged[key] = {
          id: doc.id || doc._id?.toString(),
          section_name: key,
          title: doc.title || fallback?.title || "",
          image: resolveBannerImageUrl(doc.image) || fallback?.image || "/banner.png",
          breadcrumb: doc.breadcrumb || fallback?.breadcrumb,
          altname: doc.altname || fallback?.altname,
          imgtitle: doc.imgtitle || fallback?.imgtitle,
        };
      }
    } catch (err) {
      console.warn("Error fetching page_banners, using local defaults:", err);
    }
    return merged;
  })();

  return cachedBannersPromise;
}

export async function getPageBannerBySection(
  sectionName: string
): Promise<PageBannerItem | null> {
  const key = sectionName.trim().toLowerCase();
  if (!key) return null;
  const all = await getPageBanners();
  return all[key] || null;
}
