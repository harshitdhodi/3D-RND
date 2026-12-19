import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export interface RelatedLinkItem {
  title: string;
  href: string;
  category?: string;
  description?: string;
}

interface RelatedLinksSectionProps {
  heading?: string;
  items: RelatedLinkItem[];
}

export default function RelatedLinksSection({
  heading = "Explore Related Resources",
  items,
}: RelatedLinksSectionProps) {
  if (!items || items.length === 0) return null;

  return (
    <section className="py-14 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-xl sm:text-2xl font-[family-name:var(--font-syne)] font-bold uppercase tracking-tight text-white mb-6">
          {heading}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:border-[#FFD400]/50 hover:bg-white/[0.06] transition-all flex flex-col justify-between"
            >
              <div>
                {item.category && (
                  <span className="inline-block text-[11px] font-mono uppercase tracking-wider text-[#FFD400] mb-2">
                    {item.category}
                  </span>
                )}
                <h3 className="text-base font-semibold text-white group-hover:text-[#FFD400] transition-colors">
                  {item.title}
                </h3>
                {item.description && (
                  <p className="mt-2 text-xs text-white/60 line-clamp-2">
                    {item.description}
                  </p>
                )}
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-mono uppercase tracking-wider text-white/70 group-hover:text-[#FFD400]">
                Explore <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
