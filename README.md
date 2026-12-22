# flat latte

Soluciones digitales para pequeños negocios, emprendedores y profesionales. Sitio web comercial desarrollado con Next.js, enfocado en páginas web, catálogos de venta por WhatsApp y experiencias digitales sencillas de utilizar.

**Sitio web:** [flatlatte.com](https://flatlatte.com/)

## Funcionalidades

- Catálogo de servicios y portafolio de proyectos.
- Cotizador interactivo con servicios, extras y paquetes.
- Precios dinámicos obtenidos de una API de solo lectura, con importes de referencia cuando la conexión no está disponible.
- Programa de colaboradores.
- Diseño responsive y contacto por WhatsApp.
- Optimización SEO y analítica con consentimiento.

## Stack tecnológico

- Next.js 16 (App Router) y React
- JavaScript y Tailwind CSS v4
- Bootstrap Icons y AOS
- Google Sheets y Google Apps Script para consultar tarifas públicas
- Google Analytics 4
- GitHub Pages y Cloudflare

## Desarrollo local

Requisitos: Node.js 20.9 o superior (se recomienda una versión LTS compatible) y npm.

Desde la raíz del proyecto:

```bash
npm ci
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

Las variables de entorno se configuran localmente, en `.env.local`. Para una instalación que use los valores de referencia, la API de precios es opcional. Para habilitar los servicios correspondientes, configura estas variables con los valores autorizados de tu propia implementación:

```env
NEXT_PUBLIC_PRICING_API_URL=
NEXT_PUBLIC_GA_ID=
NEXT_PUBLIC_WHATSAPP_NUMBER=
```

Las variables con prefijo `NEXT_PUBLIC_` son visibles para el navegador. No deben contener secretos. No subir el archivo `.env.local` al repositorio.

## Estructura

```text
app/
  assets/        # Datos del catálogo y funciones de precios
  components/    # Componentes de interfaz y contexto
  precios/       # Cotizador
  servicios/     # Páginas de servicios
  proyectos/     # Portafolio
  socios/        # Programa de colaboradores
public/          # Recursos estáticos
```

## Compilación y vista previa

Detén el servidor de desarrollo antes de compilar:

```bash
npm run build
npm run preview
```

El proyecto utiliza exportación estática de Next.js. La carpeta `out/` contiene el resultado del build. La versión de producción está alojada en GitHub Pages.

Los cambios de tarifas se publican desde su fuente de datos autorizada, sin recompilar el sitio.

---

☕ Made with coffee & code by [okvianey](https://okvianey.github.io).

[GitHub](https://github.com/okvianey) · [Instagram](https://instagram.com/okvianey)
