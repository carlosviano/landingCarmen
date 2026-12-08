// Las comprobaciones de la campaña de Navidad que hace el build (ver la
// integración de astro.config.mjs). Puras y con imports relativos: las carga
// la config de Astro, no una página, y ahí no hay alias `@/` ni imágenes.
import { HERO_NAVIDAD, NAVIDAD } from "../config/navidad";
import { TRONCOS } from "../config/troncos";

const PENDIENTE = /\[[^\]]*\]/;

/**
 * Lo que sigue sin dato de verdad: textos con "[...]", precios a 0, sin
 * alérgenos o con los alérgenos sin confirmar. Vacía = se puede publicar.
 */
export function pendientesTroncos(): string[] {
  const pendientes: string[] = [];
  const texto = (donde: string, valor: string | undefined) => {
    if (valor && PENDIENTE.test(valor)) pendientes.push(`${donde}: «${valor}»`);
  };

  texto("hero, franja", HERO_NAVIDAD.franja);
  texto("troncos, entradilla", TRONCOS.entradilla);
  texto("troncos, recogida", TRONCOS.recogida);
  if (!TRONCOS.alergenosRevisados)
    pendientes.push("troncos: alérgenos sin confirmar (alergenosRevisados)");

  for (const tronco of TRONCOS.troncos) {
    const donde = tronco.nombre;
    texto(`${donde}, descripción`, tronco.descripcion);
    for (const tamano of tronco.tamanos) {
      texto(`${donde}, personas`, tamano.personas);
      if (tamano.precio <= 0) pendientes.push(`${donde}: precio sin poner`);
    }
    for (const capa of tronco.componentes) {
      texto(`${donde}, capa`, capa.etiqueta);
      texto(`${donde}, capa`, capa.descripcionCorta);
    }
    if (tronco.alergenos.length === 0)
      pendientes.push(`${donde}: sin alérgenos`);
  }
  return pendientes;
}

/** Si la campaña sigue encendida después de su último día. */
export function campanaCaducada(hoy: Date = new Date()): boolean {
  const [anio, mes, dia] = NAVIDAD.hasta.split("-").map(Number);
  const finDelUltimoDia = new Date(anio!, mes! - 1, dia! + 1);
  return NAVIDAD.activa && hoy >= finDelUltimoDia;
}
