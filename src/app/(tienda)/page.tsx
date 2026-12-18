import Link from "next/link";
import { Faq } from "@/components/tienda/Faq";
import { SectionHeading } from "@/components/tienda/SectionHeading";
import { TemplateCard } from "@/components/tienda/TemplateCard";
import { TemplatePreview } from "@/components/tienda/TemplatePreview";
import {
  bestSellers,
  bundlePricing,
  bundles,
  categories,
  formatPrice,
  getTemplate,
  newArrivals,
  templates,
} from "@/lib/catalog";

const promises = [
  "14 días para pedir el reembolso",
  "Actualizaciones gratis para siempre",
  "Proyectos de clientes ilimitados",
];

const included = [
  {
    title: "Código que entiendes",
    text: "HTML, CSS y JavaScript sin frameworks. Abres la carpeta, lees el código y lo cambias a tu gusto.",
  },
  {
    title: "Listo para arrancar",
    text: "Cada plantilla trae README y configuración de Vite. Un comando y ya la tienes en el navegador.",
  },
  {
    title: "Licencia sin letra pequeña",
    text: "Úsala en todos los proyectos que quieras, para ti o para tus clientes. Una pantalla, sin jerga legal.",
  },
];

export default function HomePage() {
  const heroTemplates = ["brisa", "mercado", "umbral"]
    .map((slug) => getTemplate(slug))
    .filter((t) => t !== undefined);

  return (
    <>
      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-14 pb-20 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:pt-20">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            <span className="size-1.5 rounded-full bg-tienda-accent" />
            {templates.length} plantillas · pago único
          </p>
          <h1 className="font-display text-5xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl">
            Plantillas web listas para entregar a tus clientes
          </h1>
          <p className="mt-6 max-w-lg text-lg text-muted-foreground">
            Dashboards, tiendas online y landings en HTML, CSS y JavaScript puro. Sin frameworks,
            sin cuentas: abre la carpeta, cámbiala y publícala.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/plantillas"
              className="rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Ver las {templates.length} plantillas
            </Link>
            <Link
              href="#paquetes"
              className="rounded-full border border-border bg-card px-6 py-3 font-medium transition-colors hover:bg-secondary"
            >
              Ahorra con paquetes
            </Link>
          </div>
          <ul className="mt-8 flex flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:gap-5">
            {promises.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <span aria-hidden="true" className="text-tienda-accent">
                  ✓
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative hidden h-[420px] lg:block" aria-hidden="true">
          {heroTemplates.map((t, i) => (
            <div
              key={t.slug}
              className={
                [
                  "absolute top-0 right-0 w-[78%] rotate-2",
                  "absolute top-[34%] left-0 w-[70%] -rotate-3",
                  "absolute right-[6%] bottom-0 w-[52%] rotate-[4deg]",
                ][i]
              }
            >
              <TemplatePreview
                template={t}
                className="rounded-2xl border border-border shadow-[0_24px_50px_-24px_oklch(0.3_0.03_60/0.5)]"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Best sellers */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <SectionHeading
          title="Lo más vendido esta semana"
          subtitle="Las plantillas que más han elegido otros profesionales en los últimos siete días."
          href="/plantillas"
          linkLabel="Ver todas"
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {bestSellers(6).map((t) => (
            <TemplateCard key={t.slug} template={t} showSales />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <SectionHeading title="Explora por categoría" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => {
            const count = templates.filter((t) => t.category === c.id).length;
            return (
              <Link
                key={c.id}
                href={`/plantillas?categoria=${c.id}`}
                className="group rounded-2xl border border-border bg-card p-6 transition-colors hover:border-tienda-accent"
              >
                <p className="text-sm text-muted-foreground">{count} plantillas</p>
                <h3 className="mt-1 font-display text-2xl font-semibold">{c.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{c.description}</p>
                <span className="mt-4 inline-block text-sm font-medium text-tienda-accent transition-transform group-hover:translate-x-1">
                  Ver {c.name.toLowerCase()} →
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* New arrivals */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <SectionHeading
          title="Recién llegadas"
          href="/plantillas?orden=nuevas"
          linkLabel="Todas las novedades"
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {newArrivals(3).map((t) => (
            <TemplateCard key={t.slug} template={t} />
          ))}
        </div>
      </section>

      {/* Bundles */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <SectionHeading
          id="paquetes"
          title="Paquetes con descuento"
          subtitle="Llévate varias plantillas de una vez y paga mucho menos que comprándolas sueltas."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {bundles.map((b) => {
            const { count, full, price } = bundlePricing(b);
            const featured = b.id === "todo";
            return (
              <div
                key={b.id}
                className={
                  featured
                    ? "rounded-2xl bg-tienda-ink p-7 text-primary-foreground md:row-span-3 md:flex md:flex-col"
                    : "rounded-2xl border border-border bg-card p-7"
                }
              >
                <p className={featured ? "text-sm text-primary-foreground/70" : "text-sm text-muted-foreground"}>
                  {count} plantillas · ahorra {Math.round(b.discount * 100)}%
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold">{b.name}</h3>
                <p className={featured ? "mt-2 text-primary-foreground/75" : "mt-2 text-muted-foreground"}>
                  {b.description}
                </p>
                <p className="mt-5 flex items-baseline gap-2 md:mt-auto md:pt-5">
                  <span className="font-display text-3xl font-semibold">{formatPrice(price)}</span>
                  <span className={featured ? "text-primary-foreground/60 line-through" : "text-muted-foreground line-through"}>
                    {formatPrice(full)}
                  </span>
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* What's included */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="rounded-3xl bg-tienda-accent-soft p-8 sm:p-12">
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Qué incluye cada compra
          </h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {included.map((item, i) => (
              <div key={item.title}>
                <p className="font-display text-4xl font-semibold text-tienda-accent">0{i + 1}</p>
                <h3 className="mt-2 text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-muted-foreground">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <SectionHeading id="preguntas" title="Preguntas frecuentes" />
        <Faq />
      </section>
    </>
  );
}
