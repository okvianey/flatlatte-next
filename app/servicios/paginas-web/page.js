import ServicePage from "@/components/sections/ServicePage";
import { servicePages } from "@/assets/service-pages";
import { createPageMetadata } from "@/assets/seo";

const content = servicePages.web;

export const metadata = createPageMetadata({
  title: content.seoTitle,
  description: content.seoDescription,
  path: content.path,
  image: "/assets/img/products/pagina-web.webp",
});

export default function PaginasWebPage() {
  return <ServicePage content={content} />;
}