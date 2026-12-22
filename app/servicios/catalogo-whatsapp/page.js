import ServicePage from "@/components/sections/ServicePage";
import { servicePages } from "@/assets/service-pages";
import { createPageMetadata } from "@/assets/seo";

const content = servicePages.whatsapp;

export const metadata = createPageMetadata({
  title: content.seoTitle,
  description: content.seoDescription,
  path: content.path,
  image: "/assets/img/products/catalogo-whatsapp.webp",
});

export default function CatalogoWhatsappPage() {
  return <ServicePage content={content} />;
}