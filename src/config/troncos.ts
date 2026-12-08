// Los troncos de Navidad: /troncos y /troncos/<id>.
//
// Van aparte de CATALOGO a propósito: son de temporada, no entran en la carta
// ni en su PDF (tocar catalogo.ts obligaría a regenerarlo). Pero son tartas
// con los mismos datos, así que `Tronco` ES una `Tarta`: la ficha reutiliza
// Pedido, Alergenos y ListaComponentes tal cual.
//
// Lo que falta de la clienta va entre corchetes ("[...]") o con precio 0. En
// `main` el build falla mientras quede algo así, o mientras los alérgenos no
// estén revisados (ver `pendientesTroncos` en lib/navidad.ts): staging lo
// enseña, producción no.
//
// Si la campaña está apagada (config/navidad.ts) nada de esto se publica.
import type { Tarta } from "./catalogo";

export interface Tronco extends Omit<Tarta, "recorte"> {
  /** La foto de cerca, la real, que acompaña en la ficha a la de nieve. */
  detalle: string;
  altDetalle: string;
}

/**
 * Todos los troncos son de un solo tamaño y un solo precio. Con un tamaño, el
 * pedido no pinta selector; las personas salen en la tarjeta y en la ficha.
 */
const UNICO: Tronco["tamanos"] = [{ personas: "8–10", precio: 47 }];

/** Una capa: los troncos traen el nombre y nada más. */
const capas = (...nombres: string[]) =>
  nombres.map((etiqueta) => ({ etiqueta, descripcionCorta: "" }));

export const TRONCOS = {
  antetitulo: "Navidad en el obrador",
  titulo: "Troncos de Navidad",
  entradilla:
    "Por encargo hasta el 31 de diciembre, para recoger en el obrador el día que elijas del 10 al 31.",
  /** Los trozos de la entradilla que van en negrita en /troncos: las fechas. */
  destacados: ["hasta el 31 de diciembre", "del 10 al 31"],
  /** La pastilla de cada tarjeta y el título de la foto grande del listado. */
  pastilla: "Navidad",
  /**
   * Los días que se pueden recoger: del 10 al 31 de diciembre, de lunes a
   * viernes como siempre, y con la antelación de siempre (PEDIDO). El 25,
   * cerrado. El calendario del pedido sólo deja elegir estos.
   */
  periodo: {
    desde: "2026-12-10",
    hasta: "2026-12-31",
    cerrados: ["2026-12-25"],
  },
  /** La nota debajo del calendario. */
  recogida:
    "Del 10 al 31 de diciembre, de lunes a viernes, en el obrador y en el horario de siempre. El 24 y el 31, de 10:00 a 14:30. El 25, cerrado.",
  /**
   * Los alérgenos de abajo los confirmó Carmen (diciembre de 2026). Si se
   * cambia una receta, vuelve a false hasta que los revise: con false, `main`
   * no publica.
   */
  alergenosRevisados: true,
  troncos: [
    {
      id: "baston-de-caramelo",
      nombre: "Bastón de Caramelo",
      archivo: "tronco-baston-de-caramelo-nieve.png",
      alt: "Tronco Bastón de Caramelo, cubierto de chocolate con rayas rojas en espiral, sobre nieve.",
      detalle: "tronco-baston-de-caramelo-detalle.jpg",
      altDetalle: "El Bastón de Caramelo de cerca.",
      tamanos: UNICO,
      componentes: capas(
        "Glaseado de chocolate con leche",
        "Bizcocho de chocolate",
        "Interior de chocolate con leche",
        "Toffee",
        "Mousse de chocolate con leche",
      ),
      alergenos: ["gluten", "huevo", "leche", "soja"],
      descripcion: "Para los chocolateros.",
    },
    {
      id: "estrella-de-oriente",
      nombre: "Estrella de Oriente",
      archivo: "tronco-estrella-de-oriente-nieve.png",
      alt: "Tronco Estrella de Oriente, blanco con pliegues en abanico, sobre nieve.",
      detalle: "tronco-estrella-de-oriente-detalle.jpg",
      altDetalle: "La Estrella de Oriente de cerca.",
      tamanos: UNICO,
      componentes: capas(
        "Decoración en chocolate blanco",
        "Bizcocho genovés",
        "Interior de crema inglesa",
        "Mousse de vainilla",
      ),
      alergenos: ["gluten", "huevo", "leche", "soja"],
      descripcion: "Para los amantes de la vainilla.",
    },
    {
      id: "cascanueces",
      nombre: "Cascanueces",
      archivo: "tronco-cascanueces-nieve.png",
      alt: "Tronco Cascanueces, de chocolate con leche con un cascanueces en relieve, sobre nieve.",
      detalle: "tronco-cascanueces-detalle.jpg",
      altDetalle: "El Cascanueces de cerca.",
      tamanos: UNICO,
      componentes: capas(
        "Decoración en terciopelo de chocolate con leche",
        "Bizcocho de almendra",
        "Interior de ganache de turrón",
        "Mousse de turrón",
      ),
      alergenos: ["gluten", "huevo", "leche", "soja", "frutos-de-cascara"],
      descripcion: "No podía faltar el turrón en estas fiestas.",
    },
    {
      id: "solsticio-de-navidad",
      nombre: "Solsticio de Navidad",
      archivo: "tronco-solsticio-de-navidad-nieve.png",
      alt: "Tronco Solsticio de Navidad, con la superficie caramelizada, sobre nieve.",
      detalle: "tronco-solsticio-de-navidad-detalle.jpg",
      altDetalle: "El Solsticio de Navidad de cerca.",
      tamanos: UNICO,
      componentes: capas("Yema tostada", "Bizcocho", "Nata", "Trufa"),
      alergenos: ["gluten", "huevo", "leche", "soja"],
      descripcion: "La clásica tarta San Marcos.",
    },
  ] satisfies Tronco[] as Tronco[],
};
