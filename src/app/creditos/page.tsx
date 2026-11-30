import type { Metadata } from "next";
import { photos, unsplashPage } from "@/data/photos";
import { Notice } from "@/components/ui/Notice";

export const metadata: Metadata = { title: "Créditos fotográficos", alternates: { canonical: "/creditos" } };

export default function CreditosPage() {
  return (
    <section className="bg-paper pb-24 pt-[calc(var(--nav-h)+3rem)] text-ink">
      <div className="container-x max-w-4xl">
        <p className="eyebrow text-ink/70">Créditos</p>
        <h1 className="display mt-4 text-[13vw] sm:text-7xl md:text-8xl">Fotografías</h1>
        <Notice tone="light" className="mt-8">
          Fotografías provisionales de Unsplash (Licencia Unsplash). No muestran viviendas ni profesionales de Relevo y se sustituirán por
          fotografías propias.
        </Notice>
        <ul className="mt-10 divide-y divide-ink/15 border-y-2 border-ink">
          {photos.map((p) => (
            <li key={p.key} className="flex flex-wrap items-baseline justify-between gap-3 py-4">
              <span>
                <span className="font-bold">{p.use}</span> · <span className="text-ink/75">{p.alt}</span>
              </span>
              <a href={unsplashPage(p.id)} target="_blank" rel="noopener noreferrer" className="text-sm font-bold underline">
                Ver en Unsplash
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
