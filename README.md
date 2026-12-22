# flat latte — README FIRST

> Lee este archivo antes de retomar el proyecto, hacer cambios o volver a desplegarlo.
> Última revisión de esta guía: 22 de diciembre de 2026.

## 1. ¿Qué es flat latte?

flat latte ofrece soluciones digitales para negocios pequeños, emprendedores y profesionales. El sitio funciona como escaparate de servicios, portafolio, cotizador y canal de captación de clientes por WhatsApp.

Hay dos líneas comerciales:

- **Clientes directos:** páginas web, catálogos de ventas por WhatsApp y servicios adicionales.
- **Colaboradores:** programa de marca blanca en el que el socio gestiona al cliente y flat latte desarrolla el proyecto.

Sitio de producción: https://flatlatte.com/

Programa de colaboradores: https://flatlatte.com/socios/

## 2. Stack y arquitectura

| Tecnología                       | Para qué se utiliza                           |
| -------------------------------- | --------------------------------------------- |
| Next.js (App Router, JavaScript) | Páginas, rutas, layouts y generación estática |
| React                            | Componentes reutilizables e interacciones     |
| Tailwind CSS v4                  | Diseño responsive y estilos                   |
| Space Grotesk                    | Tipografía de encabezados                     |
| DM Sans                          | Tipografía de texto                           |
| Bootstrap Icons                  | Iconos                                        |
| AOS                              | Animaciones al hacer scroll                   |
| Google Analytics 4               | Medición de visitas e interacciones           |
| GitHub Pages                     | Alojamiento del sitio estático                |
| Cloudflare                       | Gestión del dominio y DNS                     |

La arquitectura se pensó para exportación estática (`output: "export"`). No depende de un servidor Node.js ejecutándose en producción. Las funciones nuevas deben ser compatibles con exportación estática; si requieren backend, autenticación o almacenamiento, habrá que evaluar una solución externa.

## 3. Abrir el proyecto en la Mac

Ruta local utilizada:

```bash
cd ~/flatlatte/flatlatte-next
```

Si necesitas abrirlo en VS Code:

```bash
code .
```

Si lo descargas en otra computadora, clona el repositorio correspondiente desde GitHub usando su URL real. Desde la raíz, revisa los archivos de configuración antes de instalar dependencias.

### Node.js y dependencias

```bash
node -v
npm -v
```

En una sesión anterior, el proyecto requería Node.js 20.9 o superior. Verifica el requisito de la versión de Next.js instalada en `package.json` y usa la versión definida en `.nvmrc`, si existe.

Con NVM, si tienes `.nvmrc`:

```bash
nvm use
```

Si no existe y necesitas una versión reciente compatible, puedes instalar y seleccionar Node 22:

```bash
nvm install 22
nvm use 22
```

Instalar dependencias por primera vez o al restaurar el proyecto:

```bash
npm ci
```

Este comando requiere `package-lock.json`. Si no existe, utiliza `npm install`.

## 4. Desarrollo local

```bash
npm run dev
```

Abrir http://localhost:3000/ (o el puerto que indique la terminal).

- Página principal: http://localhost:3000/
- Colaboradores: http://localhost:3000/socios/
- Cotizador: revisar la ruta `/precios/`.

Detener el servidor con **Ctrl + C** en la terminal que está ejecutando el comando.

**No mantener `npm run dev` y `npm run build` ejecutándose al mismo tiempo sobre la misma carpeta.**

## 5. Estructura del proyecto

Mapa de los archivos relevantes que hemos trabajado. No es un inventario exhaustivo; pueden existir otros archivos en el repositorio.

```text
flatlatte-next/
├── app/
│   ├── assets/
│   │   ├── seo.js
│   │   ├── service-pages.js
│   │   └── testimonials.js
│   ├── components/
│   │   ├── analytics/
│   │   │   ├── AnalyticsPreferences.js
│   │   │   └── GoogleAnalytics.js
│   │   ├── sections/
│   │   │   ├── Header.js
│   │   │   ├── HeaderSocios.js
│   │   │   ├── HeaderRouter.js
│   │   │   ├── Footer.js
│   │   │   ├── FooterSocios.js
│   │   │   ├── FooterRouter.js
│   │   │   ├── Hero.js
│   │   │   ├── About.js
│   │   │   ├── Contact.js
│   │   │   ├── Cotizador.js
│   │   │   ├── PricingSection.js
│   │   │   ├── ProductsSection.js
│   │   │   ├── ServicePage.js
│   │   │   └── Faq.js
│   │   ├── seo/
│   │   │   └── StructuredData.js
│   │   └── ui/
│   │       └── AOSProvider.js
│   ├── socios/
│   │   └── page.js
│   ├── layout.js
│   ├── globals.css
│   └── page.js
├── public/
│   └── assets/img/logo-black-a.png
├── .github/workflows/       # Si existe un flujo de despliegue
├── .env.local               # Variables locales; no subir a Git
├── next.config.*            # Configuración de Next.js
├── package.json
├── package-lock.json
└── README_FIRST.md
```

Rutas y alias utilizados en el proyecto:

- `@/components/*` → `app/components/*`
- `@/assets/*` → `app/assets/*` (según configuración del proyecto)
- `@/public/*` → `public/*`

Si un import falla, revisar `jsconfig.json` y la ubicación real del archivo.

### Qué archivo editar según lo que necesites

| Cambio                           | Archivo o ubicación                                          |
| -------------------------------- | ------------------------------------------------------------ |
| Menú de clientes directos        | `app/components/sections/Header.js`                          |
| Footer de clientes directos      | `app/components/sections/Footer.js`                          |
| Menú de colaboradores            | `app/components/sections/HeaderSocios.js`                    |
| Footer de colaboradores          | `app/components/sections/FooterSocios.js`                    |
| Texto, precios y FAQ de socios   | `app/socios/page.js`                                         |
| Cotizador de clientes directos   | `app/components/sections/Cotizador.js`                       |
| Servicios y contenido de páginas | `app/assets/service-pages.js` y componentes correspondientes |
| Estilos generales                | `app/globals.css`                                            |
| SEO general                      | `app/assets/seo.js` y `app/layout.js`                        |
| Medición GA4                     | `app/components/analytics/GoogleAnalytics.js`                |

## 6. Layout compartido y navegación independiente

`app/layout.js` centraliza las fuentes, metadata, configuración global, AOS y Google Analytics. No agregar otro header o footer directamente dentro de `app/socios/page.js`.

Los routers eligen qué navegación mostrar según la URL:

| Ruta                                                    | Header       | Footer       |
| ------------------------------------------------------- | ------------ | ------------ |
| `/`, `/precios/`, servicios y demás páginas comerciales | Header       | Footer       |
| `/socios/` y subrutas                                   | HeaderSocios | FooterSocios |

`HeaderRouter.js` usa `usePathname()` para detectar las rutas de socios. `FooterRouter.js` recibe los dos footers desde el layout y selecciona el correspondiente.

El layout raíz sigue siendo Server Component. Los routers y el header interactivo son Client Components.

### Anclas usadas en la página de socios

Si cambia un ID, actualizar también los enlaces del header y footer.

| Sección              | ID                |
| -------------------- | ----------------- |
| Hero                 | `inicio`          |
| Beneficios           | `beneficios`      |
| Tarifas              | `tarifas`         |
| Proceso              | `como-funciona`   |
| Preguntas frecuentes | `faq`             |
| Contacto             | `contacto-socios` |

El header es fijo. `scroll-padding-top: 90px` en el CSS ayuda a que las secciones no queden ocultas al navegar por anclas. Mantener suficiente padding superior en el hero.

## 7. Identidad visual y CSS

Se utiliza una paleta neutral para el sitio principal y una paleta cálida para colaboradores.

| Uso en socios            | Color     |
| ------------------------ | --------- |
| Fondo principal          | `#FAF8F4` |
| Secciones alternas       | `#EFEAE2` |
| Superficies cálidas      | `#EDE6DB` |
| Texto principal          | `#352920` |
| Botones y fondos oscuros | `#4B2E23` |
| Acento café              | `#88644F` |
| Texto secundario         | `#77665B` |
| Fondo de ganancias       | `#EAF2E8` |
| Ganancias                | `#386247` |

En Tailwind v4, mantener las reglas globales de etiquetas como `a`, `h1` y `h2` dentro de `@layer base`. Esto permite que las clases de utilidad como `text-white` tengan prioridad. Preferir `color: inherit` para enlaces y encabezados, cuando corresponda.

No introducir reglas globales fuera de las capas que obliguen a todos los enlaces o títulos a usar un color específico. Pueden producir botones oscuros con texto gris y encabezados ilegibles.

## 8. Programa de colaboradores

Modelo de precio especial para colaboradores (marca blanca), no comisión por referidos:

1. El colaborador consigue y atiende al cliente.
2. flat latte confirma el alcance, el precio especial que pagará el colaborador y el plazo estimado.
3. El colaborador decide el precio al cliente final y cierra la venta.
4. Se recibe el anticipo del 50 % del precio mayorista y los materiales.
5. flat latte desarrolla y entrega una vista previa.
6. Se consolidan las revisiones (dos rondas dentro del alcance).
7. Se obtiene aprobación, se liquida el saldo y se publica el proyecto.

Precios base definidos para el piloto:

| Servicio          | Precio que paga el colaborador | Ejemplo de precio al cliente |
| ----------------- | -----------------------------: | ---------------------------: |
| Catálogo WhatsApp |                     $1,700 MXN |                   $2,600 MXN |
| Página web        |                     $3,700 MXN |                   $5,000 MXN |
| Renovación anual  |                 Desde $300 MXN |                        Libre |

Los precios de reventa son ejemplos, no obligatorios. Cotizar extras, cambios fuera de alcance y servicios externos por separado. Confirmar precios vigentes en la hoja de control interna: **flat latte | Operación y precios de clientes directos** (pestañas Tarifas socios y Programa socios).

No publicar costos internos, remuneración, márgenes de flat latte, documentación de clientes ni enlaces privados a la hoja de operaciones en un repositorio público.

## 9. Variables de entorno y analítica

La configuración local se guarda en `.env.local`. No incluir datos sensibles en el repositorio.

Para la página de socios:

```env
NEXT_PUBLIC_WHATSAPP_NUMBER=52XXXXXXXXXX
```

Sustituye las X por el número verdadero de flat latte en formato internacional, sin signos ni espacios.

La integración de GA4 utiliza el ID de medición que configuraste previamente. Verificar el nombre exacto de su variable en `GoogleAnalytics.js` y mantener el mismo nombre en local y en la compilación de producción.

Para GitHub Actions, las variables `NEXT_PUBLIC_*` que usa el sitio deben estar disponibles **en el momento del build**. `.env.local` no se sube automáticamente al repositorio. Configurar las variables en el flujo que ya utiliza el proyecto. Recordar que las variables `NEXT_PUBLIC_*` se incluyen en el frontend y son públicas; no almacenar secretos en ellas.

Verificar que los clics a WhatsApp y el cotizador sigan reportando métricas en GA4 después de los cambios. Los eventos específicos de colaboradores propuestos anteriormente no se deben considerar implementados hasta comprobar su código y recepción.

## 10. Compilar y desplegar

### Compilar antes de hacer deploy

1. Guardar todos los archivos.
2. Detener el servidor de desarrollo con **Ctrl + C**. Si queda algún proceso activo, cerrar la terminal.
3. Abrir una terminal nueva en la raíz del proyecto.
4. Seleccionar la versión de Node correspondiente si usas NVM.
5. Ejecutar:

```bash
npm run build
```

Si la configuración de exportación estática está activa, el resultado se genera en `out/`.

### Revisar y subir cambios

```bash
git status
git diff
git add <archivos-modificados>
git commit -m "Actualiza sitio de flat latte"
git push
```

Sustituir `<archivos-modificados>` por las rutas reales a guardar. No subir `.env.local`, `node_modules/`, `.next/` ni archivos privados.

Si el despliegue está automatizado con GitHub Actions, revisar la pestaña **Actions**, esperar a que termine el flujo y verificar el sitio publicado. Si el proyecto utiliza un script de deploy independiente, comprobar su nombre en `package.json` antes de ejecutarlo.

### Dominio y hosting

- Sitio desplegado en GitHub Pages con el dominio personalizado `flatlatte.com`.
- Gestión del DNS en Cloudflare.
- Conservar la configuración existente de dominio personalizado de GitHub Pages.
- Revisar que el archivo `CNAME` se preserve en el artefacto publicado si el método de deploy utilizado lo requiere.
- Si la compilación funciona pero el sitio no carga en producción, revisar primero el flujo de GitHub, Pages, la URL publicada y los registros DNS actuales; no modificar DNS ni certificados sin diagnosticar.

## 11. Troubleshooting — cuando no hace deploy

### Error ENOTEMPTY al compilar

Ejemplo del error que apareció en este proyecto:

```text
Build error occurred
Error: ENOTEMPTY: directory not empty, rmdir
'/Users/viany/flatlatte/flatlatte-next/.next/server'
```

**Solución rápida (ya utilizada para retomar el deploy):**

1. Cierra la terminal anterior donde estabas ejecutando el proyecto.
2. Abre una terminal nueva.
3. Regresa a la carpeta de flat latte.
4. Si usas NVM, selecciona la versión de Node del proyecto.
5. Vuelve a ejecutar `npm run build` y continúa con tu deploy habitual si compila correctamente.

```bash
cd ~/flatlatte/flatlatte-next
npm run build
```

**Posible causa:** el servidor de desarrollo anterior queda funcionando o mantiene archivos abiertos dentro de `.next/server`. Next.js intenta limpiar su carpeta de compilación y puede encontrar archivos que aún están en uso o se están regenerando. Cerrar la terminal anterior suele resolverlo, si el proceso termina con ella.

No reinstales dependencias ni cambies el código como primera reacción.

Si vuelve a aparecer:

1. Confirma que no siga activo `npm run dev` en otra terminal de VS Code o en otra ventana.
2. Detén cualquier proceso de desarrollo del proyecto que siga activo.
3. Desde la raíz del proyecto, limpia la carpeta de caché y la exportación anterior:

```bash
rm -rf .next out
npm run build
```

Solo ejecutar esa limpieza dentro de `flatlatte-next`. Las dos carpetas son generadas por la compilación y se vuelven a crear. Nunca borrar `app/`, `public/` ni el repositorio Git.

### Error de versión de Node

Si Next.js indica que tu versión de Node no es compatible, revisar:

```bash
node -v
nvm ls
```

Seleccionar la versión adecuada mediante `nvm use` si existe `.nvmrc`, o `nvm use 22` si se instaló esa versión y es compatible.

### Botón oscuro con texto gris o títulos con colores incorrectos

Revisar `globals.css`, en especial estilos aplicados directamente a `a` y encabezados. Mover reglas de base a `@layer base` y usar `text-white` u otras clases de Tailwind en los componentes según corresponda.

### Header incorrecto o doble header

Asegurarse de que `layout.js` renderiza solamente `HeaderRouter` y `FooterRouter`. No renderizar simultáneamente `Header` y `HeaderRouter`.

### Enlaces del menú de socios no funcionan

Comparar sus href con los IDs que existen en `app/socios/page.js`. Si el contenido queda detrás del header fijo, revisar el scroll padding.

### Botón de WhatsApp no abre el contacto correcto

Confirmar que la variable de entorno está configurada, reiniciar el servidor de desarrollo si se editó `.env.local` y volver a compilar para producción.

## 12. Checklist antes de publicar

- [ ] Probar home, servicios, precios y socios en móvil y escritorio.
- [ ] Revisar anclas, CTAs y enlaces de WhatsApp.
- [ ] Confirmar precios públicos vigentes.
- [ ] Revisar colores y contraste.
- [ ] Verificar comportamiento del header y footer en ambas experiencias.
- [ ] Confirmar que la compilación termina sin errores.
- [ ] Revisar `git status` y no subir variables privadas.
- [ ] Esperar la finalización del flujo de despliegue.
- [ ] Abrir el sitio publicado y verificar la última versión.

---

### Nota de mantenimiento

Esta guía se elaboró a partir de la estructura, configuración y código compartidos durante el trabajo de flat latte. No se inspeccionó el repositorio completo ni su flujo de GitHub Actions. Los nombres exactos de configuración, scripts y rutas deben contrastarse con el proyecto local. Mantén el documento actualizado cuando cambien precios, dependencias, variables o el método de deploy.

## Author

☕️ Made with coffee & code by [okvianey](https://okvianey.github.io)

- Github - [@okvianey](https://github.com/okvianey)
- Instagram - [@okvianey](https://instagram.com/okvianey)
