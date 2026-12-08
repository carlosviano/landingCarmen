// La campaña de los troncos de Navidad: si está encendida y hasta cuándo.
//
// Mientras `activa` sea true, el build publica /troncos y /troncos/<id>, la
// portada abre con el hero de Navidad en vez del de siempre y "Troncos" va el
// primero en el menú. En false, nada de eso existe y /troncos* redirige a
// /catalogo (lo escribe el build en _redirects, ver astro.config.mjs).
//
// Se apaga A MANO, con un PR que pone `activa: false`: el sitio es estático y
// nadie lo vuelve a construir el 1 de enero. Para que no se olvide, el build
// avisa en cuanto `hasta` ha pasado y la campaña sigue encendida.
//
// Va en su propio archivo, sin imágenes ni nada más, porque lo importa
// astro.config.mjs.

export const NAVIDAD = {
  activa: true,
  /**
   * Último día de campaña: el último de recogida (TRONCOS.periodo). A partir
   * del siguiente, el build avisa de que toca apagarla.
   */
  hasta: "2026-12-31",
} as const;

/** Lo que dice el hero de la portada mientras dura la campaña. */
export const HERO_NAVIDAD = {
  antetitulo: "Navidad en el obrador",
  titular: "Troncos de Navidad",
  entradilla: "Troncos para la mesa de estas fiestas, solo por encargo.",
  accion: "Ver los troncos",
  /** La línea de la franja, debajo del banner. */
  franja: "Encargos hasta el 31 de diciembre · Recogida en el obrador",
  /** El banner apaisado de escritorio, en src/assets/images. */
  banner: "hero-troncos.png",
  /**
   * La versión vertical (4:5) para móvil. Con `null`, el móvil pinta el
   * banner de escritorio debajo del texto, recortado por los lados.
   */
  bannerMovil: "hero-troncos-movil.png" as string | null,
  alt: "Los cuatro troncos de Navidad, en fila sobre nieve.",
} as const;
