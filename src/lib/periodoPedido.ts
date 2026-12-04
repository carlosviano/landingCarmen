// El pedido con un periodo de recogida acotado (los troncos de Navidad: del
// 10 al 31 de diciembre, con días cerrados): qué días deja elegir el
// calendario y por qué no vale uno.
//
// Va aparte de lib/pedido.ts porque ese archivo entra en la huella de la
// carta en PDF (scripts/huella-carta.mjs) y esto no sale en la carta.
import { PEDIDO } from "@/config/pedido";
import { aISO, deISO, esLaborable, fechaMinima } from "@/lib/pedido";

export interface Periodo {
  /** Primer y último día de recogida, en ISO, los dos incluidos. */
  desde: string;
  hasta: string;
  /** Días dentro del periodo en que no se abre, en ISO. */
  cerrados: readonly string[];
}

/** La primera fecha del calendario: la antelación de siempre o `desde`. */
export function primeraDelPeriodo(periodo: Periodo, hoy = new Date()): string {
  const minima = aISO(fechaMinima(hoy));
  return minima > periodo.desde ? minima : periodo.desde;
}

/** Si un día se puede elegir, sin contar la antelación. */
export function dentroDelPeriodo(periodo: Periodo, fecha: Date): boolean {
  const iso = aISO(fecha);
  return (
    esLaborable(fecha) &&
    iso >= periodo.desde &&
    iso <= periodo.hasta &&
    !periodo.cerrados.includes(iso)
  );
}

/** Por qué un día de recogida no vale, o `null` si vale. */
export function problemaFechaPeriodo(
  iso: string,
  periodo: Periodo,
  hoy = new Date(),
): string | null {
  if (!iso) return "Elige el día de recogida para poder pedirlo.";
  if (iso < aISO(fechaMinima(hoy)))
    return `Hacen falta ${PEDIDO.antelacion} de antelación. Elige otro día.`;
  if (!dentroDelPeriodo(periodo, deISO(iso)))
    return "Ese día no hay recogida. Elige otro.";
  return null;
}
