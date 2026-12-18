import Link from "next/link";
import { TemplatePreview } from "@/components/tienda/TemplatePreview";
import { formatPrice, getCategory } from "@/lib/catalog";
import type { Template } from "@/types/store";

export function TemplateCard({ template, showSales = false }: { template: Template; showSales?: boolean }) {
  const discount = template.oldPrice
    ? Math.round((1 - template.price / template.oldPrice) * 100)
    : null;

  return (
    <Link
      href={`/plantillas/${template.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-[0_18px_40px_-20px_oklch(0.3_0.03_60/0.35)] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
    >
      <div className="relative">
        <TemplatePreview template={template} />
        <div className="absolute top-3 left-3 flex gap-1.5">
          {template.isNew && (
            <span className="rounded-full bg-tienda-ink px-2.5 py-1 text-xs font-medium text-primary-foreground">
              Nueva
            </span>
          )}
          {discount !== null && (
            <span className="rounded-full bg-tienda-accent px-2.5 py-1 text-xs font-medium text-white">
              −{discount}%
            </span>
          )}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-xl font-semibold">{template.name}</h3>
          <p className="shrink-0 text-right">
            <span className="font-semibold">{formatPrice(template.price)}</span>
            {template.oldPrice && (
              <span className="ml-1.5 text-sm text-muted-foreground line-through">
                {formatPrice(template.oldPrice)}
              </span>
            )}
          </p>
        </div>
        <p className="text-sm text-muted-foreground">{template.tagline}</p>
        <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 pt-3 text-xs text-muted-foreground">
          <span className="rounded-full bg-secondary px-2 py-0.5 text-secondary-foreground">
            {getCategory(template.category).name}
          </span>
          <span>
            {template.pages} {template.pages === 1 ? "página" : "páginas"}
          </span>
          <span>{template.sizeKb} KB</span>
          {showSales && template.salesThisWeek > 0 && (
            <span className="font-medium text-tienda-accent">
              {template.salesThisWeek} vendidas esta semana
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
