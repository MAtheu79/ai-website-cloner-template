"use client";

import { useMemo, useState } from "react";
import { TemplateCard } from "@/components/tienda/TemplateCard";
import { categories, templates } from "@/lib/catalog";
import { isSortOption, sortLabels, type SortOption } from "@/lib/sort";
import { cn } from "@/lib/utils";
import type { CategoryId } from "@/types/store";

export function CatalogBrowser({
  initialCategory,
  initialSort,
}: {
  initialCategory: CategoryId | "todas";
  initialSort: SortOption;
}) {
  const [category, setCategory] = useState<CategoryId | "todas">(initialCategory);
  const [sort, setSort] = useState<SortOption>(initialSort);
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = templates.filter((t) => {
      if (category !== "todas" && t.category !== category) return false;
      if (!q) return true;
      return [t.name, t.tagline, ...t.tags].some((field) => field.toLowerCase().includes(q));
    });
    return [...filtered].sort((a, b) => {
      switch (sort) {
        case "nuevas":
          return Number(Boolean(b.isNew)) - Number(Boolean(a.isNew));
        case "precio-asc":
          return a.price - b.price;
        case "precio-desc":
          return b.price - a.price;
        default:
          return b.salesThisWeek - a.salesThisWeek;
      }
    });
  }, [category, sort, query]);

  const chips: { id: CategoryId | "todas"; label: string }[] = [
    { id: "todas", label: "Todas" },
    ...categories.map((c) => ({ id: c.id, label: c.name })),
  ];

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filtrar por categoría" className="flex flex-wrap gap-2">
          {chips.map((chip) => (
            <button
              key={chip.id}
              type="button"
              aria-pressed={category === chip.id}
              onClick={() => setCategory(chip.id)}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm transition-colors",
                category === chip.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card hover:bg-secondary",
              )}
            >
              {chip.label}
            </button>
          ))}
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <label className="sr-only" htmlFor="buscar">
            Buscar plantillas
          </label>
          <input
            id="buscar"
            type="search"
            placeholder="Buscar: finanzas, moda, reservas…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="h-10 rounded-full border border-input bg-card px-4 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:w-64"
          />
          <label className="sr-only" htmlFor="orden">
            Ordenar
          </label>
          <select
            id="orden"
            value={sort}
            onChange={(e) => {
              const value = e.target.value;
              if (isSortOption(value)) setSort(value);
            }}
            className="h-10 rounded-full border border-input bg-card px-4 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            {(Object.keys(sortLabels) as SortOption[]).map((key) => (
              <option key={key} value={key}>
                {sortLabels[key]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="mb-4 text-sm text-muted-foreground" aria-live="polite">
        {results.length} {results.length === 1 ? "plantilla" : "plantillas"}
      </p>

      {results.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((t) => (
            <TemplateCard key={t.slug} template={t} showSales={sort === "populares"} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-border p-12 text-center">
          <p className="font-medium">No hay plantillas que coincidan.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("todas");
            }}
            className="mt-3 text-sm font-medium text-tienda-accent hover:underline"
          >
            Quitar filtros
          </button>
        </div>
      )}
    </div>
  );
}
