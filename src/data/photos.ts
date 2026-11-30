/**
 * Fotografías PROVISIONALES de Unsplash (Licencia Unsplash: uso gratuito, comercial incluido, sin atribución obligatoria).
 * Se sustituirán por fotografías propias de viviendas reales. Ver /creditos.
 *
 * `npm run photos` las descarga a public/images/<key>.jpg para servirlas en local.
 * Si el archivo local no existe, el navegador las pide a Unsplash; si tampoco se puede, se muestra la composición SVG.
 */
export interface Photo {
  key: string;
  id: string;
  alt: string;
  use: string;
}

export const photos: Photo[] = [
  { key: "hero", id: "9gJ_pfIqNrE", alt: "Villa blanca moderna con piscina y palmeras bajo un cielo azul", use: "Inicio · hero" },
  { key: "limpieza", id: "YZxGx9hAivY", alt: "Persona haciendo la cama en un dormitorio luminoso", use: "Limpieza" },
  { key: "mantenimiento", id: "t5YUoHW6zRo", alt: "Herramientas de mano ordenadas en un estante", use: "Mantenimiento" },
  { key: "checkin", id: "mdy3hCD3LhU", alt: "Fachada blanca con puerta azul claro y ducha exterior", use: "Check-in y check-out" },
  { key: "lavanderia", id: "qPNgpYUCW0c", alt: "Pila de toallas blancas limpias", use: "Lavandería" },
  { key: "reposicion", id: "6O4n8TYtk2s", alt: "Productos de baño colocados en una cesta tejida", use: "Reposición" },
  { key: "piscina", id: "fqtDuyL5VxE", alt: "Piscina con tumbona y sombrilla", use: "Piscina y jardinería" },
  { key: "pack", id: "qiZM3PV3LMs", alt: "Casa blanca moderna con piscina y patio", use: "Pack cambio de huésped" },
  { key: "costa", id: "bJpG6tmQMmE", alt: "Playa de arena con océano turquesa y edificios blancos", use: "Quiénes somos" },
];

export const photoByKey = (key: string) => photos.find((p) => p.key === key);
export const unsplashPage = (id: string) => `https://unsplash.com/photos/${id}`;
export const unsplashImage = (id: string, w = 2400) => `https://unsplash.com/photos/${id}/download?w=${w}`;
