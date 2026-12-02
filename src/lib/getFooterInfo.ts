export interface FooterInfoData {
  logo?: string;
  favicon?: string;
  footer_desc?: string;
  address?: string;
  mapurl?: string;
  contact_no?: string[];
  email?: string[];
}

export const DEFAULT_FOOTER_INFO: FooterInfoData = {
  logo: "/logo.svg",
  footer_desc:
    "RnD Technosoft is an integrated digital agency engineering high-performance Next.js web applications, enterprise software architectures, omnichannel marketing funnels, and commercial 8K visual production.",
  address:
    "3rd Floor, Sapphire, Daman Rd, above Axis Bank, Daulat Nagar, Chala, Vapi, Gujarat 396191",
  mapurl: "https://maps.app.goo.gl/7tX5zSdgBo65nbKL7",
  contact_no: ["+91-730 494 5823"],
  email: ["bdm@rndtechnosoft.com", "rndtechnosoft@gmail.com"],
};

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3058";

function resolveAssetUrl(path?: string): string | undefined {
  if (!path || path.trim() === "") return undefined;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  if (path.startsWith("/uploads/")) return `${API_BASE_URL}${path}`;
  return path;
}

function normalizeStringArray(val: unknown): string[] {
  if (Array.isArray(val)) {
    return val.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof val === "string" && val.trim() !== "") {
    return [val.trim()];
  }
  return [];
}

export async function getFooterInfo(): Promise<FooterInfoData> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/data/footer-info?limit=1`, {
      cache: "no-store",
    });

    if (!res.ok) {
      return DEFAULT_FOOTER_INFO;
    }

    const json = await res.json();
    const data = Array.isArray(json?.data) ? json.data[0] : json?.data;

    if (!data) {
      return DEFAULT_FOOTER_INFO;
    }

    const contactNoList = normalizeStringArray(data.contact_no);
    const emailList = normalizeStringArray(data.email);

    return {
      logo: resolveAssetUrl(data.logo) || DEFAULT_FOOTER_INFO.logo,
      favicon: resolveAssetUrl(data.favicon),
      footer_desc: data.footer_desc || DEFAULT_FOOTER_INFO.footer_desc,
      address: data.address || DEFAULT_FOOTER_INFO.address,
      mapurl: data.mapurl || DEFAULT_FOOTER_INFO.mapurl,
      contact_no:
        contactNoList.length > 0 ? contactNoList : DEFAULT_FOOTER_INFO.contact_no,
      email: emailList.length > 0 ? emailList : DEFAULT_FOOTER_INFO.email,
    };
  } catch (error) {
    console.warn("Error fetching footer info, using defaults:", error);
    return DEFAULT_FOOTER_INFO;
  }
}
