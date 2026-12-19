"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  ArrowRight,
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
  HeartPulse,
  UtensilsCrossed,
  ShoppingBag,
  Hotel,
  GraduationCap,
  Building2,
  Rocket,
  Plane,
  Factory,
  Landmark,
  FlaskConical,
  Sprout,
} from "lucide-react";
import CyberButton from "@/components/CyberButton";
import ServicesMegaMenu, { SERVICE_MEGA_CATEGORIES } from "@/components/ServicesMegaMenu";
import { getIndustries } from "@/lib/getIndustriesData";
import { getFooterInfo, DEFAULT_FOOTER_INFO } from "@/lib/getFooterInfo";

export default function Navbar() {
  const pathname = usePathname();
  const [isSticky, setIsSticky] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);
  const [industriesMenuOpen, setIndustriesMenuOpen] = useState(false);
  const megaMenuTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const industriesTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      // Navbar is transparent for hero section only; sticky for all other sections
      const heroSection = document.getElementById("home");
      if (heroSection) {
        const rect = heroSection.getBoundingClientRect();
        const isPastHero = rect.bottom <= window.innerHeight + 20;
        setIsSticky(isPastHero);
      } else {
        setIsSticky(window.scrollY > 60);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMouseEnterServices = () => {
    if (megaMenuTimeoutRef.current) clearTimeout(megaMenuTimeoutRef.current);
    if (industriesTimeoutRef.current) clearTimeout(industriesTimeoutRef.current);
    setIndustriesMenuOpen(false);
    setServicesMenuOpen(true);
  };

  const handleMouseLeaveServices = () => {
    megaMenuTimeoutRef.current = setTimeout(() => {
      setServicesMenuOpen(false);
    }, 300);
  };

  const handleMouseEnterIndustries = () => {
    if (industriesTimeoutRef.current) clearTimeout(industriesTimeoutRef.current);
    if (megaMenuTimeoutRef.current) clearTimeout(megaMenuTimeoutRef.current);
    setServicesMenuOpen(false);
    setIndustriesMenuOpen(true);
  };

  const handleMouseLeaveIndustries = () => {
    industriesTimeoutRef.current = setTimeout(() => {
      setIndustriesMenuOpen(false);
    }, 200);
  };

  const defaultIndustryDropdownItems = [
    {
      num: "01",
      title: "Manufacturing & Industrial",
      category: "Industrial Innovation",
      href: "/industries/manufacturing",
      icon: Factory,
    },
    {
      num: "02",
      title: "Healthcare & Dental",
      category: "Healthcare Technology",
      href: "/industries/healthcare",
      icon: HeartPulse,
    },
    {
      num: "03",
      title: "Food & FMCG",
      category: "Consumer & Brand Growth",
      href: "/industries/food-fmcg",
      icon: UtensilsCrossed,
    },
    {
      num: "04",
      title: "Retail & E-Commerce",
      category: "Digital Commerce",
      href: "/industries/retail-ecommerce",
      icon: ShoppingBag,
    },
    {
      num: "05",
      title: "Hospitality & Resorts",
      category: "Hospitality Experiences",
      href: "/industries/hospitality",
      icon: Hotel,
    },
    {
      num: "06",
      title: "Education & Training",
      category: "Education & Learning",
      href: "/industries/education",
      icon: GraduationCap,
    },
    {
      num: "07",
      title: "Real Estate & Construction",
      category: "Property & Infrastructure",
      href: "/industries/real-estate",
      icon: Building2,
    },
    {
      num: "08",
      title: "Startups & Professional Services",
      category: "Growth & SaaS",
      href: "/industries/startups-professional-services",
      icon: Rocket,
    },
    {
      num: "09",
      title: "Travel & Tourism",
      category: "Travel & Hospitality Tech",
      href: "/industries/travel-tourism",
      icon: Plane,
    },
    {
      num: "10",
      title: "Finance & FinTech",
      category: "Financial Technology",
      href: "/industries/finance-fintech",
      icon: Landmark,
    },
    {
      num: "11",
      title: "Pharmaceuticals & Life Sciences",
      category: "Life Sciences & Pharma",
      href: "/industries/pharmaceuticals-life-sciences",
      icon: FlaskConical,
    },
    {
      num: "12",
      title: "Agriculture & Agritech",
      category: "Smart Agriculture",
      href: "/industries/agriculture-agritech",
      icon: Sprout,
    },
  ];

  const [industryDropdownItems, setIndustryDropdownItems] = useState(defaultIndustryDropdownItems);
  const [logoSrc, setLogoSrc] = useState<string>(DEFAULT_FOOTER_INFO.logo || "/logo.svg");

  useEffect(() => {
    getFooterInfo().then((info) => {
      if (info.logo) setLogoSrc(info.logo);
    }).catch(() => {});
    const SLUG_ICON_MAP: Record<string, any> = {
      "manufacturing": Factory,
      "healthcare": HeartPulse,
      "food-fmcg": UtensilsCrossed,
      "retail-ecommerce": ShoppingBag,
      "hospitality": Hotel,
      "education": GraduationCap,
      "real-estate": Building2,
      "startups-professional-services": Rocket,
      "travel-tourism": Plane,
      "finance-fintech": Landmark,
      "pharmaceuticals-life-sciences": FlaskConical,
      "agriculture-agritech": Sprout,
    };
    getIndustries().then((list) => {
      if (Array.isArray(list) && list.length > 0) {
        setIndustryDropdownItems(
          list.map((ind, idx) => ({
            num: ind.number || String(idx + 1).padStart(2, "0"),
            title: ind.title,
            category: ind.category || "Industry Solutions",
            href: `/industries/${ind.slug}`,
            icon: SLUG_ICON_MAP[ind.slug] || Factory,
          }))
        );
      }
    }).catch(() => {});
  }, []);

  const navLinks = [
    { name: "Our Universe", href: "/about-us" },
    { name: "The Ecosystem", href: "/services", hasMega: true },
    { name: "Our Creations", href: "/portfolio" },
    // { name: "Join the Orbit", href: "/career" },
    { name: "Sectors in Focus", href: "/industries", hasIndustriesMega: true },
    { name: "Insights", href: "/insights" },
  ];

  return (
    <header
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out px-3 sm:px-6 md:px-8 lg:px-12 w-full max-w-full ${
        isSticky
          ? "bg-[#06080e]/95 backdrop-blur-2xl border-b border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.85)] py-2.5 sm:py-3"
          : pathname !== "/"
          ? "max-md:bg-[#06080e]/98 max-md:backdrop-blur-xl max-md:border-b max-md:border-white/10 bg-transparent border-b border-transparent shadow-none py-3.5 sm:py-5"
          : "bg-transparent border-b border-transparent shadow-none py-3.5 sm:py-5"
      }`}
    >
      <div className="w-full max-w-7xl mx-auto flex items-center justify-between relative">
        {/* Brand Logo in crisp white pill capsule */}
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div className="pr-2 sm:pr-3 rounded-xl transition-all flex items-center">
            <img
              src={logoSrc}
              alt="RND Technosoft Logo"
              className="h-8 sm:h-11 md:h-12 lg:h-14 xl:h-16 w-auto object-contain transition-transform group-hover:scale-[1.03]"
            />
          </div>
        </Link>

        {/* Center Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-3.5 xl:gap-7 text-xs xl:text-[15px] font-semibold text-white/90">
          {navLinks.map((link) => {
            const isActive =
              (link.href === "/about-us" && pathname === "/about-us") ||
              (link.href === "/contact-us" && pathname === "/contact-us") ||
              (link.href === "/services" && pathname?.startsWith("/services")) ||
              (link.href === "/portfolio" && pathname?.startsWith("/portfolio")) ||
              (link.href === "/career" && pathname === "/career") ||
              (link.href === "/insights" && pathname?.startsWith("/insights"));

            if (link.hasMega) {
              return (
                <div
                  key={link.name}
                  onMouseEnter={handleMouseEnterServices}
                  onMouseLeave={handleMouseLeaveServices}
                  className="py-3 group/mega"
                >
                  <a
                    href={link.href}
                    className={`relative inline-flex items-center gap-1.5 transition-colors hover:text-[#FFD400] drop-shadow-md ${isActive || servicesMenuOpen
                        ? "text-[#FFD400] font-bold"
                        : "text-white/90"
                      }`}
                  >
                    <span>{link.name}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${servicesMenuOpen
                          ? "rotate-180 text-[#FFD400]"
                          : "text-white/70 group-hover:text-[#FFD400] group-hover/mega:rotate-180 group-hover/mega:text-[#FFD400]"
                        }`}
                    />
                    {(isActive || servicesMenuOpen) && (
                      <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#FFD400] shadow-[0_0_8px_#FFD400] rounded-full" />
                    )}
                  </a>

                  {/* Services Mega Menu with Categories & Subcategories */}
                  <ServicesMegaMenu
                    isOpen={servicesMenuOpen}
                    onClose={() => setServicesMenuOpen(false)}
                    onMouseEnter={handleMouseEnterServices}
                    onMouseLeave={handleMouseLeaveServices}
                  />
                </div>
              );
            }

            if (link.hasIndustriesMega) {
              const isIndustryActive = pathname?.startsWith("/industries");
              return (
                <div
                  key={link.name}
                  onMouseEnter={handleMouseEnterIndustries}
                  onMouseLeave={handleMouseLeaveIndustries}
                  className="relative py-1"
                >
                  <a
                    href={link.href}
                    className={`inline-flex items-center gap-1.5 transition-colors hover:text-[#FFD400] drop-shadow-md ${isIndustryActive || industriesMenuOpen
                        ? "text-[#FFD400] font-bold"
                        : "text-white/90"
                      }`}
                  >
                    <span>{link.name}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${industriesMenuOpen
                          ? "rotate-180 text-[#FFD400]"
                          : "text-white/70 group-hover:text-[#FFD400]"
                        }`}
                    />
                  </a>
                  {(isIndustryActive || industriesMenuOpen) && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#FFD400] shadow-[0_0_8px_#FFD400] rounded-full" />
                  )}

                  {/* Industries Minimal Dropdown - Two Column */}
                  {industriesMenuOpen && (
                    <div
                      className="hidden lg:block absolute top-full left-1/2 -translate-x-1/2 pt-3 z-50 w-[560px] animate-fadeIn"
                      onMouseEnter={handleMouseEnterIndustries}
                      onMouseLeave={handleMouseLeaveIndustries}
                    >
                      <div className="rounded-2xl bg-[#07090e]/98 backdrop-blur-3xl border border-white/15 shadow-[0_30px_90px_rgba(0,0,0,0.95)] overflow-hidden">
                        {/* Top Accent Bar */}
                        <div className="h-1 w-full bg-gradient-to-r from-[#FFD400]/0 via-[#FFD400] to-[#FFD400]/0" />
                        
                        {/* Industries Grid - Two Columns */}
                        <div className="p-4 grid grid-cols-2 gap-2">
                          {industryDropdownItems.map((item, idx) => {
                            const Icon = item.icon;
                            return (
                              <a
                                key={idx}
                                href={item.href}
                                onClick={() => setIndustriesMenuOpen(false)}
                                className="group flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/[0.05] border border-transparent hover:border-white/10 transition-all"
                              >
                                <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-white/[0.06] border border-white/10 text-[#FFD400] group-hover:bg-[#FFD400] group-hover:text-black group-hover:scale-105 transition-all flex-shrink-0">
                                  <Icon className="w-4 h-4" />
                                </div>
                                <span className="text-xs font-medium text-neutral-300 group-hover:text-[#FFD400] transition-colors leading-tight font-[family-name:var(--font-jakarta)]">
                                  {item.title}
                                </span>
                              </a>
                            );
                          })}
                        </div>

                        {/* Bottom Bar */}
                        <div className="px-4 py-3 bg-black/60 border-t border-white/10 flex items-center justify-between text-xs">
                          <Link
                            href="/industries"
                            onClick={() => setIndustriesMenuOpen(false)}
                            className="inline-flex items-center gap-1.5 text-neutral-400 hover:text-[#FFD400] transition-colors font-[family-name:var(--font-jakarta)]"
                          >
                            <span>View All</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>

                          <Link
                            href="/contact-us"
                            onClick={() => setIndustriesMenuOpen(false)}
                            className="inline-flex items-center gap-1.5 text-[#FFD400] font-bold hover:underline font-[family-name:var(--font-jakarta)]"
                          >
                            <span>Contact</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <a
                key={link.name}
                href={link.href}
                className={`relative py-1 transition-colors hover:text-[#FFD400] drop-shadow-md ${isActive ? "text-[#FFD400] font-bold" : "text-white/90"
                  }`}
              >
                <span>{link.name}</span>
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#FFD400] shadow-[0_0_8px_#FFD400] rounded-full" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Action: Contact CTA button (Desktop only) + Mobile Hamburger */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Contact CTA - Desktop only (hidden on small devices) */}
          <div className="hidden lg:block">
            <CyberButton
              href="/contact-us"
              size="sm"
              variant="gold"
              className="!text-[10px] sm:!text-xs !py-1 sm:!py-1.5 !px-2.5 sm:!px-3.5 shadow-[0_0_15px_rgba(255,212,0,0.4)] hover:shadow-[0_0_30px_rgba(255,212,0,0.7)] ring-1 ring-[#FFD400]/40 hover:ring-[#FFD400]/80 whitespace-nowrap"
            >
              LET&apos;S TALK
            </CyberButton>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            className="lg:hidden p-2 rounded-lg bg-black/60 backdrop-blur-md border border-white/20 text-white hover:text-[#FFD400] transition-colors shrink-0 z-50 cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* ----------------- MOBILE DRAWER NAVIGATION (DARK VERSION) ----------------- */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-[#07090e]/98 backdrop-blur-2xl border-b border-white/15 px-6 py-6 flex flex-col gap-3 shadow-2xl max-h-[85vh] overflow-y-auto animate-fadeIn text-white">
          {navLinks.map((link) => {
            const isMobileActive =
              (link.href === "/about-us" && pathname === "/about-us") ||
              (link.href === "/contact-us" && pathname === "/contact-us") ||
              (link.href === "/services" && pathname === "/services") ||
              (link.href === "/portfolio" && pathname?.startsWith("/portfolio")) ||
              (link.href === "/career" && pathname === "/career") ||
              (link.href === "/industries" && pathname?.startsWith("/industries")) ||
              (link.href === "/insights" && pathname === "/insights");

            return (
              <div key={link.name}>
                <a
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-base font-semibold py-2 px-3 rounded-lg flex items-center justify-between transition-colors ${isMobileActive
                      ? "bg-[#FFD400]/20 text-[#FFD400] font-bold"
                      : "text-neutral-300 hover:bg-white/[0.05] hover:text-white"
                    }`}
                >
                  <span>{link.name}</span>
                  {(link.hasMega || link.hasIndustriesMega) && (
                    <ChevronDown className="w-4 h-4 text-neutral-400" />
                  )}
                </a>

                {/* Mobile sub-links for Services (Categorized Mega Menu) */}
                {link.hasMega && (
                  <div className="py-2 flex flex-col gap-2.5 mt-1 border-t border-white/10 pt-2.5">
                    {SERVICE_MEGA_CATEGORIES.map((cat) => {
                      const Icon = cat.icon;
                      return (
                        <div key={cat.id} className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                          <Link
                            href={cat.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className="flex items-center justify-between text-xs font-mono text-[#FFD400] font-bold uppercase tracking-wider mb-2"
                          >
                            <span className="flex items-center gap-2">
                              <Icon className="w-3.5 h-3.5" />
                              <span>{cat.num} {"//"} {cat.name}</span>
                            </span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </Link>
                          <div className="grid grid-cols-1 gap-1 pl-2 border-l border-white/10">
                            {cat.subcategories.map((sub, sIdx) => (
                              <Link
                                key={sIdx}
                                href={sub.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="py-1.5 px-2 rounded-lg text-xs text-neutral-300 hover:text-[#FFD400] hover:bg-white/[0.05] flex items-center justify-between"
                              >
                                <span>{sub.title}</span>
                                {sub.badge && (
                                  <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-[#FFD400]/20 text-[#FFD400]">
                                    {sub.badge}
                                  </span>
                                )}
                              </Link>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Mobile sub-links for Industries (White rings, no inner borders, rounded-md) */}
                {link.hasIndustriesMega && (
                  <div className="py-2 grid grid-cols-1 sm:grid-cols-2 gap-1.5 mt-1 border-t border-white/10 pt-2">
                    {industryDropdownItems.map((ind, i) => {
                      const Icon = ind.icon;
                      return (
                        <a
                          key={i}
                          href={ind.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center gap-3 p-2.5 rounded-md bg-[#08090d] text-neutral-200 hover:text-[#FFD400] hover:bg-white/[0.06] transition-all group"
                        >
                          <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 bg-white/[0.04] border border-white text-[#FFD400] group-hover:border-[#FFD400] transition-colors">
                            <Icon className="w-4 h-4" />
                          </div>
                          <span className="text-xs font-medium leading-tight group-hover:text-[#FFD400]">
                            {ind.title}
                          </span>
                        </a>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
          {/* Mobile Contact CTA inside Hamburger Dropdown */}
          <div className="mt-4 pt-4 border-t border-white/10 w-full">
            <CyberButton
              href="/contact-us"
              variant="gold"
              fullWidth
              onClick={() => setMobileMenuOpen(false)}
              className="justify-center !py-3 shadow-[0_0_20px_rgba(255,212,0,0.4)]"
            >
              LET&apos;S TALK
            </CyberButton>
          </div>
        </div>
      )}
    </header>
  );
}
