# 02-6 · Los troncos, también en el mapa

## Qué se hizo

Las páginas de los troncos llegaron a la web después de los demás pasos de
la spec 02. Les faltaba lo mismo que ya tenían las tartas: un cartel propio
en Google (título y descripción) y un sitio en el mapa de la web (sitemap).

## El cartel

```ts
titulo: "Troncos de Navidad por encargo en Málaga",
```

Ese título **no se ve dentro de la página**. Sale en la pestaña del
navegador y es la línea azul que se pulsa en Google. El titular grande sigue
siendo «Troncos de Navidad», como quiere Carmen. Google puede escribir otro
título si cree que encaja mejor con lo que alguien ha buscado.

La descripción de cada tronco no se escribe a mano: se monta con sus
personas, su precio y sus capas. Si cambia el precio, cambia sola.

## Cuando acaba la Navidad

La campaña tiene un interruptor en `src/config/navidad.ts`:

```ts
activa: true,
```

Al ponerlo en `false` y publicar, las páginas de los troncos desaparecen,
salen del mapa, y quien abra un enlace viejo llega a la carta. **No se apaga
solo**: hay que hacerlo a mano después del 31 de diciembre.

## Un arreglo de paso

La pavlova de melocotón ahora es de mango. Su dirección vieja llevaba a la
nueva, pero si acababa en barra (`/`) daba error. Ahora funcionan las dos.
