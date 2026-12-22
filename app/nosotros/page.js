import AboutMe from "@/components/sections/AboutMe";
import { createPageMetadata } from "@/assets/seo";

export const metadata = createPageMetadata({
  title: "Estudio de desarrollo web en Coatzacoalcos",

  description:
    "Somos Flat latte, un pequeño estudio de desarrollo web en Coatzacoalcos, Veracruz. Creamos soluciones digitales simples y funcionales para negocios de todo México.",

  path: "/nosotros/",
});

export default function Nosotros() {
  return (
    <main>
      <AboutMe />
    </main>
  );
}