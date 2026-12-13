// Los troncos de Navidad con sus fotos ya resueltas. Sólo para el servidor:
// tira de `fotoDe`, que importa las imágenes (igual que lib/tartas.ts).
import { TRONCOS, type Tronco } from "@/config/troncos";
import { fotoDe } from "@/lib/fotos";

export interface TroncoConFotos {
  tronco: Tronco;
  /** La de nieve: tarjeta del listado y foto principal de la ficha. */
  foto: ImageMetadata;
  /** La real, de cerca, al lado en la ficha. */
  detalle: ImageMetadata;
}

export function conFotos(tronco: Tronco): TroncoConFotos {
  return {
    tronco,
    foto: fotoDe(tronco.archivo)!,
    detalle: fotoDe(tronco.detalle)!,
  };
}

export const troncosConFotos = () => TRONCOS.troncos.map(conFotos);

/**
 * La description de la ficha para los buscadores. La `descripcion` del tronco
 * es media frase ("Para los chocolateros.") y fuera de la ficha no dice qué
 * es. Precio y personas van delante: si Google corta, corta el relleno.
 */
export function descripcionSeoTronco({ tamanos, componentes }: Tronco) {
  const [{ personas, precio }] = tamanos;
  const capas = componentes.map(({ etiqueta }) => etiqueta.toLowerCase());
  return `Tronco de Navidad para ${personas} personas, ${precio} €, por encargo en Málaga. Con ${new Intl.ListFormat("es").format(capas)}.`;
}
