"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, ChevronRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  getPageBannerBySection,
  resolveBannerSectionFromPath,
  PageBannerItem,
} from "@/lib/getPageBanners";
import { resolveImageUrl } from "@/lib/resolveImageUrl";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface PageBannerProps {
  title: string;
  subtitle?: string;
  breadcrumb?: string;
  breadcrumbHref?: string;
  parentBreadcrumb?: { label: string; href: string } | BreadcrumbItem[];
  breadcrumbs?: BreadcrumbItem[];
  imageSrc?: string;
  className?: string;
  imagePosition?: string;
  imageClassName?: string;
  imageStyle?: React.CSSProperties;
  size?: "default" | "compact";
  imgtitle?: string;
  altname?: string;
  sectionName?: string;
  titleAs?: "h1" | "h2" | "div";
}

// Well-known section route mappings for automatic breadcrumb linking
const DEFAULT_ROUTE_MAP: Record<string, string> = {
  home: "/",
  portfolio: "/portfolio",
  services: "/services",
  industries: "/industries",
  career: "/career",
  careers: "/career",
  "contact us": "/contact-us",
  "about us": "/about-us",
  insights: "/insights",
  blogs: "/insights",
  "legal policies": "/privacy-policy",
  "privacy policy": "/privacy-policy",
  "terms of service": "/terms-of-service",
  "cookie policy": "/cookies-policy",
};

export default function PageBanner({
  title,
  subtitle,
  breadcrumb,
  breadcrumbHref,
  parentBreadcrumb,
  breadcrumbs,
  imageSrc = "/banner.png",
  className = "",
  imagePosition = "object-[center_60%]",
  imageClassName = "",
  imageStyle,
  size = "default",
  imgtitle,
  altname,
  sectionName,
  titleAs = "h1",
}: PageBannerProps) {
  const pathname = usePathname();
  const [dynamicBanner, setDynamicBanner] = useState<PageBannerItem | null>(null);
  const bannerRef = useRef<HTMLElement>(null);
  const imageWrapperRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const resolvedSection = sectionName || resolveBannerSectionFromPath(pathname);
    if (!resolvedSection) return;
    let active = true;
    getPageBannerBySection(resolvedSection).then((data) => {
      if (active && data) {
        setDynamicBanner(data);
      }
    });
    return () => {
      active = false;
    };
  }, [sectionName, pathname]);

  const effectiveTitle = dynamicBanner?.title || title;
  const effectiveImage = resolveImageUrl(dynamicBanner?.image || imageSrc) || imageSrc;
  const effectiveBreadcrumb = dynamicBanner?.breadcrumb || breadcrumb;
  const effectiveImgTitle = dynamicBanner?.imgtitle || imgtitle;
  const effectiveAltName = dynamicBanner?.altname || altname;
  const TitleTag = titleAs;

  let firstLine = "";
  let secondLine = "";

  if (subtitle) {
    firstLine = effectiveTitle;
    secondLine = subtitle;
  } else if (effectiveTitle && effectiveTitle.includes(" ")) {
    const parts = effectiveTitle.trim().split(/\s+/);
    firstLine = parts[0];
    secondLine = parts.slice(1).join(" ");
  } else {
    firstLine = "";
    secondLine = effectiveTitle || "";
  }

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

      // 1. Slow, ultra-smooth cinematic zoom out on open
      if (imageRef.current) {
        const isRightAligned =
          imagePosition.includes("right") ||
          imagePosition.includes("%") ||
          imageClassName.includes("right");

        gsap.fromTo(
          imageRef.current,
          {
            scale: isMobile ? 1.0 : 1.08,
            transformOrigin: isRightAligned ? "92% 50%" : "center bottom",
          },
          {
            scale: 1.0,
            duration: isMobile ? 1 : 8,
            ease: "power1.out",
          }
        );

        // 2. Parallax effect on scroll
        if (!isMobile) {
          gsap.to(imageRef.current, {
            yPercent: 20,
            ease: "none",
            scrollTrigger: {
              trigger: bannerRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }
      }

      // 3. Foreground Content gentle upward float on scroll (Desktop only)
      if (!isMobile) {
        gsap.to(".banner-content-wrap", {
          y: -40,
          opacity: 0.55,
          ease: "none",
          scrollTrigger: {
            trigger: bannerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      const tl = gsap.timeline({ delay: isMobile ? 0 : 0.1 });

      // 4. Breadcrumb nav fade-in
      tl.from(
        ".banner-nav-anim",
        { opacity: 0, y: isMobile ? 6 : 12, duration: isMobile ? 0.2 : 0.4, ease: "power3.out" },
        0.05
      );

      // 5. Typewriter Caret appears with a soft glow
      tl.from(
        ".typewriter-caret",
        { opacity: 0, scaleY: 0, duration: 0.2, ease: "power2.out" },
        0.15
      );

      // 6. First line letters smooth typewriter effect with soft blur & gentle lift
      if (firstLine && !isMobile) {
        tl.from(
          ".typewriter-char-1",
          {
            opacity: 0,
            y: 12,
            filter: "blur(4px)",
            scale: 0.95,
            duration: 0.25,
            stagger: 0.05,
            ease: "power2.out",
          },
          0.15
        );
      }

      // 7. Yellow line laser expands smoothly
      tl.from(
        ".banner-line-anim",
        { scaleX: 0, transformOrigin: "left", duration: isMobile ? 0.25 : 0.4, ease: "power3.inOut" },
        firstLine && !isMobile ? 0.35 : 0.1
      );

      // 8. Second line letters smooth typewriter effect
      if (!isMobile) {
        tl.from(
          ".typewriter-char-2",
          {
            opacity: 0,
            y: 12,
            filter: "blur(4px)",
            scale: 0.95,
            duration: 0.25,
            stagger: 0.05,
            ease: "power2.out",
          },
          firstLine ? 0.45 : 0.25
        );
      }

      // 9. Caret smooth breathing pulse loop
      tl.to(".typewriter-caret", {
        opacity: 0.2,
        repeat: -1,
        yoyo: true,
        duration: 0.65,
        ease: "power1.inOut",
      });
    }, bannerRef);

    return () => ctx.revert();
  }, [firstLine, secondLine, imagePosition, imageClassName]);

  const isCompact = size === "compact";
  const isLong = secondLine.length > 22;
  const titleSizeClass = isCompact
    ? "text-base sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl"
    : isLong
      ? "text-base sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl"
      : "text-lg sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl";

  const heightClass = isCompact
    ? "mt-[56px] sm:mt-[72px] md:mt-0 aspect-[2.3/1] sm:aspect-auto sm:min-h-[240px] md:h-[55vh] lg:h-[60vh] pb-2 sm:pb-[55px] md:pb-[65px] pt-0 md:pt-20"
    : "mt-[56px] sm:mt-[72px] md:mt-0 aspect-[2.2/1] sm:aspect-auto sm:min-h-[280px] md:h-[65vh] lg:h-[80vh] pb-2 sm:pb-[65px] md:pb-[85px] pt-0 md:pt-24";

  // Normalize breadcrumbs & resolve links with deduplication
  const normalizedCrumbs: BreadcrumbItem[] = [];

  const resolveHref = (label: string, explicitHref?: string): string | undefined => {
    if (explicitHref) return explicitHref;
    const clean = label.trim().toLowerCase();
    return DEFAULT_ROUTE_MAP[clean];
  };

  if (breadcrumbs && breadcrumbs.length > 0) {
    breadcrumbs.forEach((item) => {
      if (!item || !item.label) return;
      if (item.label.trim().toLowerCase() === "home") return;
      // Deduplicate consecutive identical crumbs
      const last = normalizedCrumbs[normalizedCrumbs.length - 1];
      if (last && last.label.trim().toUpperCase() === item.label.trim().toUpperCase()) {
        if (!last.href && item.href) last.href = item.href;
        return;
      }
      normalizedCrumbs.push({
        label: item.label,
        href: resolveHref(item.label, item.href),
      });
    });
  } else {
    // 1. Process parentBreadcrumb
    if (parentBreadcrumb) {
      if (Array.isArray(parentBreadcrumb)) {
        parentBreadcrumb.forEach((pb) => {
          if (pb && pb.label && pb.label.trim().toLowerCase() !== "home") {
            normalizedCrumbs.push({
              label: pb.label,
              href: resolveHref(pb.label, pb.href),
            });
          }
        });
      } else if (parentBreadcrumb.label && parentBreadcrumb.label.trim().toLowerCase() !== "home") {
        normalizedCrumbs.push({
          label: parentBreadcrumb.label,
          href: resolveHref(parentBreadcrumb.label, parentBreadcrumb.href),
        });
      }
    }

    // 2. Process current breadcrumb / title
    const rawBreadcrumb = effectiveBreadcrumb || effectiveTitle;
    if (rawBreadcrumb) {
      // Split on slashes if provided as compound string (e.g., "PORTFOLIO / CATEGORY / PROJECT")
      if (rawBreadcrumb.includes(" / ") || rawBreadcrumb.includes(" /") || rawBreadcrumb.includes("/ ")) {
        const parts = rawBreadcrumb.split(/\s*\/\s*/).filter(Boolean);
        parts.forEach((part, idx) => {
          const last = normalizedCrumbs[normalizedCrumbs.length - 1];
          // Prevent repeating parent token (e.g. parent is "PORTFOLIO" and first compound token is also "PORTFOLIO")
          if (last && last.label.trim().toUpperCase() === part.trim().toUpperCase()) {
            return;
          }
          const isLast = idx === parts.length - 1;
          normalizedCrumbs.push({
            label: part,
            href: isLast ? resolveHref(part, breadcrumbHref) : resolveHref(part),
          });
        });
      } else {
        const last = normalizedCrumbs[normalizedCrumbs.length - 1];
        if (!last || last.label.trim().toUpperCase() !== rawBreadcrumb.trim().toUpperCase()) {
          normalizedCrumbs.push({
            label: rawBreadcrumb,
            href: resolveHref(rawBreadcrumb, breadcrumbHref),
          });
        }
      }
    }
  }

  return (
    <section
      ref={bannerRef}
      data-page-banner="true"
      className={`relative z-10 w-full ${heightClass} bg-[#050608] text-white flex flex-col justify-end overflow-hidden select-none px-4 sm:px-8 lg:px-12 ${className}`}
    >
      {/* Background Image: Smooth Slow Zoom on Open + Scroll Parallax */}
      <div
        ref={imageWrapperRef}
        className="absolute inset-0 z-0 overflow-hidden pointer-events-none"
      >
        <div
          ref={imageRef}
          className="relative w-full h-full will-change-transform"
        >
          <Image
            src={effectiveImage}
            alt={effectiveAltName || (effectiveTitle ? `${effectiveTitle} Banner` : "RnD Technosoft Banner")}
            title={effectiveImgTitle || (effectiveTitle ? `${effectiveTitle} Banner` : "RnD Technosoft Banner")}
            fill
            priority
            unoptimized
            className={`object-cover object-center md:${imagePosition} ${imageClassName}`}
            style={imageStyle}
          />
        </div>
      </div>

      {/* Smooth Bottom Dissolve into Galactic Space Background */}
      <div className="absolute inset-x-0 bottom-0 h-6 sm:h-16 md:h-32 bg-gradient-to-t from-[#050608] via-[#050608]/40 to-transparent pointer-events-none z-[2]" />

      {/* Foreground Content: Main Heading and Breadcrumb Only */}
      <div className="banner-content-wrap relative z-10 w-full max-w-7xl mx-auto flex flex-col items-start will-change-transform">
        {/* Breadcrumb */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: "https://rndtechnosoft.com/",
                },
                ...normalizedCrumbs.map((crumb, idx) => ({
                  "@type": "ListItem",
                  position: idx + 2,
                  name: crumb.label,
                  ...(crumb.href
                    ? {
                        item: crumb.href.startsWith("http")
                          ? crumb.href
                          : `https://rndtechnosoft.com${crumb.href.startsWith("/") ? "" : "/"}${crumb.href}`,
                      }
                    : {}),
                })),
              ],
            }),
          }}
        />
        <nav
          aria-label="Breadcrumb"
          className="banner-nav-anim flex flex-wrap items-center gap-1 sm:gap-2 text-[9px] sm:text-xs font-mono uppercase tracking-widest text-white/80 mb-1 sm:mb-4 pb-0.5 sm:pb-2 border-b border-white/20 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]"
        >
          <Link
            href="/"
            className="flex items-center gap-1.5 text-white/70 hover:text-[#FFD400] transition-colors group shrink-0"
          >
            <Home className="w-3.5 h-3.5 text-white/50 group-hover:text-[#FFD400] transition-colors" />
            <span>Home</span>
          </Link>
          {normalizedCrumbs.map((crumb, idx) => {
            const isLast = idx === normalizedCrumbs.length - 1;
            return (
              <React.Fragment key={idx}>
                <ChevronRight className="w-3 h-3 text-white/40 shrink-0" />
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className={`transition-colors truncate max-w-[280px] sm:max-w-md ${isLast
                      ? "text-[#FFD400] font-bold hover:text-white"
                      : "text-white/70 hover:text-[#FFD400]"
                      }`}
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span
                    className={`truncate max-w-[280px] sm:max-w-md ${isLast ? "text-[#FFD400] font-bold" : "text-white/70"
                      }`}
                  >
                    {crumb.label}
                  </span>
                )}
              </React.Fragment>
            );
          })}
        </nav>

        {/* Main Heading with Typewriter Letter Reveal Animation */}
        <div className="flex flex-col drop-shadow-[0_4px_30px_rgba(0,0,0,0.95)]">
          {firstLine ? (
            <>
              <TitleTag
                aria-label={firstLine}
                className={`${titleSizeClass} font-[family-name:var(--font-syne)] font-bold tracking-tight text-white leading-[0.88] uppercase`}
              >
                <span className="sr-only">{firstLine}</span>
                <span aria-hidden="true">
                  {firstLine.split("").map((char, idx) => (
                    <span
                      key={idx}
                      className="typewriter-char-1 inline-block"
                    >
                      {char === " " ? "\u00A0" : char}
                    </span>
                  ))}
                </span>
              </TitleTag>
              <div className="flex items-center gap-1.5 sm:gap-4 mt-1 sm:mt-3">
                <span className="banner-line-anim w-5 sm:w-12 md:w-16 h-[2px] sm:h-[2.5px] bg-[#FFD400] block shrink-0 shadow-[0_0_14px_rgba(255,212,0,0.9)]" />
                <div className="flex items-center">
                  <span
                    aria-label={secondLine}
                    className={`${titleSizeClass} font-[family-name:var(--font-syne)] font-bold tracking-tight text-white leading-[0.88] uppercase`}
                  >
                    <span className="sr-only">{secondLine}</span>
                    <span aria-hidden="true">
                      {secondLine.split("").map((char, idx) => (
                        <span
                          key={idx}
                          className="typewriter-char-2 inline-block"
                        >
                          {char === " " ? "\u00A0" : char}
                        </span>
                      ))}
                    </span>
                  </span>
                  <span aria-hidden="true" className="typewriter-caret inline-block w-[2.5px] sm:w-[4px] md:w-[6px] h-[0.7em] sm:h-[0.75em] bg-[#FFD400] ml-1 sm:ml-2 align-middle shadow-[0_0_12px_rgba(255,212,0,0.95)]" />
                </div>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-1.5 sm:gap-4">
              <span className="banner-line-anim w-5 sm:w-12 md:w-16 h-[2px] sm:h-[2.5px] bg-[#FFD400] block shrink-0 shadow-[0_0_14px_rgba(255,212,0,0.9)]" />
              <div className="flex items-center">
                <TitleTag
                  aria-label={secondLine}
                  className={`${titleSizeClass} font-[family-name:var(--font-syne)] font-bold tracking-tight text-white leading-[0.88] uppercase`}
                >
                  <span className="sr-only">{secondLine}</span>
                  <span aria-hidden="true">
                    {secondLine.split("").map((char, idx) => (
                      <span
                        key={idx}
                        className="typewriter-char-2 inline-block"
                      >
                        {char === " " ? "\u00A0" : char}
                      </span>
                    ))}
                  </span>
                </TitleTag>
                <span aria-hidden="true" className="typewriter-caret inline-block w-[2.5px] sm:w-[4px] md:w-[6px] h-[0.7em] sm:h-[0.75em] bg-[#FFD400] ml-1 sm:ml-2 align-middle shadow-[0_0_12px_rgba(255,212,0,0.95)]" />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
