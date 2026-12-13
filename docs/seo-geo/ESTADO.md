# SEO local, Google Business Profile y GEO: estado

Índice vivo del trabajo. Para retomarlo en un chat nuevo basta con: «Haz el
paso X de la spec NN».

- Datos del negocio tal y como se publican en todas partes: [DATOS-NEGOCIO.md](DATOS-NEGOCIO.md)
- Plantilla para specs nuevas: [specs/_PLANTILLA.md](specs/_PLANTILLA.md)
- Notas explicadas para quien no sabe de webs ni de marketing: [notes/](notes/README.md)

## Cómo trabajar (para cualquier asistente)

1. Lee este archivo, `DATOS-NEGOCIO.md` y la spec que te pidan. No hace falta
   leer más specs.
2. **No inventes ningún dato del negocio**: precios, formación, plazos,
   zonas, alérgenos, reseñas. Si falta uno, pregúntalo. Todo lo que se
   publique sale de `DATOS-NEGOCIO.md` o de `src/config/`.
3. Un paso por mensaje. Lo que haga Carmen va redactado para reenviárselo tal
   cual, sin jerga.
4. Código: rama nueva desde `main`, siguiendo `AGENTS.md`. Antes de enseñarlo,
   `npm run check` y `npm run build`. **Nunca commit sin enseñar el diff**, y
   commits sin `Co-Authored-By`. Los PR se abren en el navegador (no hay `gh`).
5. Paneles externos (Cloudflare, Google, Bing): explica qué cambia y espera el
   OK antes de tocar nada.
6. Al acabar un paso, actualiza los checks y el «Registro» de la spec, y la
   tabla y «En curso» de este archivo.
7. Y escribe su nota en `notes/` (`<spec>-<paso>-<tema>.md`, enlazada en
   `notes/README.md`): qué se hizo, por qué, y trozos del código
   explicados, para alguien que nunca ha hecho una web ni marketing, con
   palabras que entienda un niño de 12 años. Las palabras nuevas, al
   `notes/glosario.md`.

## En curso

**Spec 01**: Google Business Profile → [specs/01-google-business-profile.md](specs/01-google-business-profile.md)
Ficha verificada y con 16 reseñas, todas de 5 estrellas (2026-12-13).
Pasos 1–4 hechos; falta el paso 5 (sus textos están por redactar: no
llegaron a guardarse en el repo).
Mientras tanto se avanza con la **spec 02** → [specs/02-seo-tecnico-base.md](specs/02-seo-tecnico-base.md),
ahora en la rama `feat/seo-base-navidad` (`feat/seo-tecnico-base` puesta al
día con `main`, más los troncos). Pasos 1 a 5 hechos; falta el PR (paso 6).

## Bloqueantes

- [x] ~~Teléfono en producción~~: mergeado en `main` (#50) y comprobado en
      la web en vivo el 2026-10-15.
- [x] ~~La web dice «Primera planta» sin el local~~: «local 7» añadido en
      `feat/seo-tecnico-base` (spec 02, paso 3); sale a producción con el PR.
- [x] ~~`staging` va por detrás de `main`~~: su `src/` ya es igual al de
      `main` (comprobado el 2026-12-13).

## Fases

| Spec | Tarea | Fase | Quién | Estado |
|---|---|---|---|---|
| 00 | Montar SDD y fijar los datos del negocio | Semana 1 | Carlos + asistente | hecho |
| 01 | Google Business Profile: crear y verificar | Semana 1 | Carmen + Carlos | en curso: verificada; falta el paso 5 |
| 02 | Web: `site`, sitemap, canonical, robots `Sitemap:`, 301 de pages.dev, titles y descriptions | Semana 1 | Carlos/asistente | en curso |
| 03 | Open Graph y Twitter cards | Semana 1 | Carlos/asistente | pendiente |
| 04 | Search Console (dominio por DNS) y Bing Webmaster Tools | Semana 1 | Carlos | en curso: el dominio ya está en Search Console; falta enviar el sitemap y Bing |
| 05 | JSON-LD desde `src/config` (Bakery, Person, WebSite, Product/Offer, Breadcrumb) | Mes 1 | Carlos/asistente | pendiente |
| 06 | GBP completo: productos, servicios, atributos, fotos, primera publicación | Mes 1 | Carmen + Carlos | pendiente |
| 07 | Reseñas: enlace, cuándo pedirlas, respuestas | Mes 1 | Carmen | pendiente |
| 08 | NAP fuera de la web: Instagram, Bing Places, Apple Business Connect | Mes 1 | Carlos + Carmen | pendiente |
| 09 | Contenido citable: preguntas frecuentes visibles (sin marcado FAQPage), «Sobre Carmen», alérgenos | Mes 1 | Carlos/asistente | pendiente |
| 10 | ~~`llms.txt`~~ | — | — | descartada (2026-12-12) |
| 11 | Menciones externas: Torreblanca, bodas.net/Zankyou, prensa local, guías | Meses 2–3 | Carlos + Carmen | pendiente |
| 12 | Páginas por ocasión (solo con contenido y fotos reales) | Meses 2–3 | Carlos/asistente | pendiente |
| 13 | Rutina mensual de GBP para Carmen | Meses 2–3 | Carmen | pendiente |
| 14 | Medición: GSC, Cloudflare Web Analytics, panel mensual de IA | Meses 2–3 | Carlos | pendiente |
| 15 | Volver a evaluar herramientas de pago (OpenSEO/DataForSEO) | Mes 3 | Carlos | pendiente |

## Decisiones tomadas

- **2026-10-15.** Los specs viven en el repo, en `docs/seo-geo/`, rama
  `docs/seo-geo` (worktree `../landingCarmen-seo-geo`), separados del resto
  del trabajo.
- **2026-10-15.** Los nombres de las tartas que se publican fuera son el
  `nombre` de `src/config/catalogo.ts` (el de la web). Los `id` son slugs y no
  se tocan, para que las URLs no cambien.
- **2026-10-15.** Nada de herramientas SEO de pago hasta el mes 3 (spec 15).
  Con un dominio nuevo y un negocio local, lo gratis basta: GSC, Bing y el
  panel manual de IA.
- **2026-10-15.** Dominio canónico: `https://estimadacarmela.com/`, sin www.
  `www` ya hace una 301 hacia él (comprobado con curl).

- **2026-12-12.** Prioridad de negocio: primero los troncos y la Navidad
  (hasta el 31 de diciembre), después la carta, y por detrás bodas y eventos.
- **2026-12-12.** Los titulares (h1) no se cambian: lo pide la clienta. Las
  palabras que se buscan van en el title, la description y el texto.
- **2026-12-12.** Sin `llms.txt` (Google lo ignora) y sin marcado FAQPage
  (Google dejó de enseñarlo el 2026-05-07). Las preguntas frecuentes, si se
  hacen, van como texto visible.
- **2026-12-12.** Bots de IA: se permiten todos, también los de
  entrenamiento. `robots.txt` ya lo hace con su `Allow: /`.
- **2026-12-12.** Acabada la campaña, los troncos se esconden del todo: fuera
  de la web y del sitemap, y sus URLs redirigen a la carta.
- **2026-12-13.** Las tartas de boda se trabajan en `/eventos/`; las de
  cumpleaños, en `/personalizadas/`. Sin página nueva por ahora.
- **2026-12-13.** Esta versión sale sin las páginas legales. La de
  privacidad va después, aparte de las otras tres, en cuanto estén el nombre
  y el NIF y alguien que sepa revise el texto.
- **2026-12-13.** Roscones de Reyes: en espera de que Carmen decida. No se
  anuncian hasta entonces.

## Datos confirmados

- Coordenadas 36.7212034, -4.3645263: correctas. Se puede quitar el `TODO`
  de `site.ts`.
- La pantalla de «próximamente» está desactivada en producción y la web está
  abierta (comprobado).
- La ficha de Google se creó desde cero y está verificada.
- La línea 2 de la dirección es «Primera planta, local 7». El local de al
  lado (local 8) tiene ficha propia, así que el número de local hace falta
  para distinguirlos.
- Carmen monta las mesas dulces en el lugar del evento, así que la ficha es
  híbrida: dirección visible más zona de servicio.
- Los precios y tamaños de la carta de `DATOS-NEGOCIO.md` son correctos.

## Datos pendientes de pedir (cuando toque)

Si se puede ir al obrador sin cita dentro del horario · si Carmen quiere la
dirección visible en Google · cuenta de Google de Carmen · formas de pago ·
si hay entrega o solo recogida · plazo de personalizadas y eventos · zona que
cubre en eventos · alérgenos y trazas · fotos disponibles · nombres y fechas
exactos de su formación y experiencia.
