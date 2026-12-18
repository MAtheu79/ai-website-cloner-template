import type { Metadata } from "next";
import { CatalogBrowser } from "@/components/tienda/CatalogBrowser";
import { isCategoryId, templates } from "@/lib/catalog";
import { isSortOption } from "@/lib/sort";

export const metadata: Metadata = {
  title: "Catálogo de plantillas",
  description: "Todas las plantillas de dashboards, tiendas, landings y pantallas de acceso.",
};

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ categoria?: string; orden?: string }>;
}) {
  const { categoria, orden } = await searchParams;
  const initialCategory = isCategoryId(categoria) ? categoria : "todas";
  const initialSort = isSortOption(orden) ? orden : "populares";

  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
      <header className="mb-10">
        <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          Catálogo de plantillas
        </h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          {templates.length} plantillas en HTML, CSS y JavaScript. Pago único, actualizaciones
          gratis y licencia para proyectos ilimitados.
        </p>
      </header>
      <CatalogBrowser
        key={`${initialCategory}-${initialSort}`}
        initialCategory={initialCategory}
        initialSort={initialSort}
      />
    </div>
  );
}
