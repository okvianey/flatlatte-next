import Head from 'next/head';
import Cotizador from '../components/sections/Cotizador';
import { mantenimientoPlans } from '@/assets/products';
import MantenimientoSection from '../components/sections/MantenimientoSection';
import CTASection from '../components/sections/CTASection';
import { createPageMetadata } from "@/assets/seo";

export const metadata = createPageMetadata({
  title: "Precios de páginas web y catálogos digitales",

  description:
    "¿Cuánto cuesta una página web? Catálogos por WhatsApp desde $1,900 MXN y páginas web desde $4,500 MXN. Configura y cotiza tu proyecto en línea.",

  path: "/precios/",
});

export default function Precios() {
  return (
      
  <div className="section">
    <div className='container'>
      <Cotizador />
      <MantenimientoSection plans={mantenimientoPlans} />
      <CTASection />
    </div>
  </div>

  );
}