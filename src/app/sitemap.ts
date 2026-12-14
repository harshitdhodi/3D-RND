import type { MetadataRoute } from "next";
import { categoryPagesData } from "@/data/categoryPagesData";
import { industriesList } from "@/data/industriesData";
import { blogsData } from "@/data/blogsData";
import { fetchBlogs } from "@/lib/blogApi";
import { getPortfolioCategories, getPortfolioProjects } from "@/lib/getPortfolioData";
import { getCanonicalUrl } from "@/lib/siteUrl";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    "/",
    '/about-us',
    '/contact-us',
    '/services',
    '/industries',
    '/portfolio',
    '/insights',
    '/career',
  ];

  const [portfolioCategories, portfolioProjects, fetchedBlogs] = await Promise.all([
    getPortfolioCategories(),
    getPortfolioProjects(),
    fetchBlogs(),
  ]);
  const blogs = fetchedBlogs.length > 0 ? fetchedBlogs : blogsData;
  const serviceRoutes = Object.values(categoryPagesData).flatMap((category) => [
    `/${category.slug}`,
    ...category.subcategories.map((subcategory) => subcategory.href),
  ]);
  const portfolioRoutes = [
    ...portfolioCategories.map((category) => `/portfolio/${category.slug}`),
    ...portfolioProjects
      .filter((project) => project.published && project.category_slug && project.slug)
      .map((project) => `/portfolio/${project.category_slug}/${project.slug}`),
  ];
  const industryRoutes = industriesList.map((industry) => `/industries/${industry.slug}`);
  const insightRoutes = blogs.map((blog) => `/insights/${blog.slug || blog.id}`);
  const routes = new Set([
    ...staticRoutes,
    ...serviceRoutes,
    ...portfolioRoutes,
    ...industryRoutes,
    ...insightRoutes,
  ]);

  return Array.from(routes, (route) => ({
    url: getCanonicalUrl(route),
    changeFrequency: route === "/" ? "daily" : "weekly",
    priority: route === "/" ? 1 : 0.7,
  }));
}
