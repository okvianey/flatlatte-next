import '@/globals.css'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Process from '@/components/sections/Process'
import LastProjects from '@/components/sections/LastProjects'
import Faq from '@/components/sections/Faq'
import Contact from '@/components/sections/Contact'
import ProductsSection from '@/components/sections/ProductsSection'
import Testimonials from "@/components/sections/Testimonials";
import { createPageMetadata } from "@/assets/seo";
import StructuredData from "@/components/seo/StructuredData";

export const metadata = createPageMetadata({
  path: "/",
});


export default function Home() {
  return (
    <>
      <StructuredData />
      <Hero />
      <About />
      <ProductsSection />
      <LastProjects />
      <Testimonials />
      <Process />
      <Faq />
      <Contact />
    </>
  )
}