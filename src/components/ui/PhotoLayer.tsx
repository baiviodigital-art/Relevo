"use client";

import { useState } from "react";
import { photoByKey, unsplashImage } from "@/data/photos";

/**
 * Capa fotográfica sobre la composición SVG.
 * Orden: archivo local (/images/<key>.jpg) → Unsplash → se oculta y queda el SVG.
 */
export function PhotoLayer({ photoKey, alt, priority }: { photoKey: string; alt?: string; priority?: boolean }) {
  const photo = photoByKey(photoKey);
  const [stage, setStage] = useState<0 | 1 | 2>(0);
  if (!photo || stage === 2) return null;
  const src = stage === 0 ? `/images/${photo.key}.jpg` : unsplashImage(photo.id);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt ?? photo.alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      onError={() => setStage((s) => (s === 0 ? 1 : 2))}
      className="absolute inset-0 h-full w-full object-cover"
    />
  );
}
