import ServicePage from "@/components/sections/ServicePage";
import { servicePages } from "@/assets/service-pages";
import { createPageMetadata } from "@/assets/seo";

const content = servicePages.local;

export const metadata = createPageMetadata({
  title: content.seoTitle,
  description: content.seoDescription,
  path: content.path,
});

export default function DisenoWebCoatzacoalcosPage() {
  return <ServicePage content={content} />;
}