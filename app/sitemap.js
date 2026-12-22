import { portfolioItems } from "@/assets/portfolio-items";
import { siteConfig } from "@/assets/seo";

export const dynamic = "force-static";

export default function sitemap() {
  const staticPages = [
    "/",
    "/precios/",
    "/proyectos/",
    "/nosotros/",
  ];

  const projectPages = portfolioItems
    .filter(
      (project) =>
        project.href &&
        project.href.startsWith("/proyectos/") &&
        project.showPortfolio !== false
    )
    .map((project) => project.href);

  const urls = [...new Set([
    ...staticPages,
    ...projectPages,
  ])];

  return urls.map((path) => ({
    url: new URL(path, siteConfig.url).href,
  }));
}