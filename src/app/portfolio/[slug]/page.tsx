import PortfolioSlugClient from "./PortfolioSlugClient";
import {
  DEFAULT_CATEGORIES,
  DEFAULT_PORTFOLIO_PROJECTS_LIST,
} from "@/lib/getPortfolioData";

export function generateStaticParams() {
  return DEFAULT_CATEGORIES.map(({ slug }) => ({ slug }));
}

export default async function PortfolioSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const initialCategory =
    DEFAULT_CATEGORIES.find(
      (item) => item.slug.toLowerCase() === slug.toLowerCase(),
    ) || null;

  const initialProjects = initialCategory
    ? DEFAULT_PORTFOLIO_PROJECTS_LIST.filter((project) => {
        const projectCategory = (project.category_slug || "").toLowerCase().trim();
        const categorySlug = initialCategory.slug.toLowerCase().trim();
        return (
          (projectCategory === categorySlug ||
            projectCategory.includes(categorySlug) ||
            categorySlug.includes(projectCategory)) &&
          project.published !== false
        );
      })
    : [];

  return (
    <PortfolioSlugClient
      slug={slug}
      initialCategory={initialCategory}
      initialProjects={initialProjects}
    />
  );
}
