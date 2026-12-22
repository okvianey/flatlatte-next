import SociosClient from "./SociosClient";

export const metadata = {
  title: "Programa de colaboradores",

  description:
    "Ofrece páginas web y catálogos digitales bajo tu propia marca. Amplía tus servicios con el programa de colaboradores de flat latte sin necesidad de programar.",

  alternates: {
    canonical: "/socios/",
  },
};

export default function SociosPage() { return <SociosClient />; }
