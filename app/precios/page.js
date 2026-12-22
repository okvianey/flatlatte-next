import Head from 'next/head';
import Cotizador from '../components/sections/Cotizador';
import MantenimientoSection from '../components/sections/MantenimientoSection';
import CTASection from '../components/sections/CTASection';
import { createPageMetadata } from "@/assets/seo";

export const metadata = createPageMetadata({
  title: "Precios de páginas web y catálogos digitales",

  description:
    "¿Cuánto cuesta una página web? Consulta las tarifas de catálogos por WhatsApp y páginas web. Configura y cotiza tu proyecto en línea.",

  path: "/precios/",
});

export default function Precios() {
  return (
      
  <div className="section">
    <div className='container'>
      <Cotizador />
      <MantenimientoSection />
      <CTASection />
    </div>
  </div>

  );
}