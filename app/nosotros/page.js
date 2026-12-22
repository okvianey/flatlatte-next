import AboutMe from "@/components/sections/AboutMe";

export const metadata = {
  title: "Nosotros | Flat Latte",
  description:
    "Somos un estudio digital independiente que desarrolla soluciones web para pequeños negocios en México.",
  alternates: {
    canonical: "https://flatlatte.com/nosotros/"
  }
};

export default function NosotrosPage() {
  return <AboutMe />;
}