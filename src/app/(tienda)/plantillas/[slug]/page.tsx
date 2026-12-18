import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BuyButton } from "@/components/tienda/BuyButton";
import { SectionHeading } from "@/components/tienda/SectionHeading";
import { TemplateCard } from "@/components/tienda/TemplateCard";
import { TemplatePreview } from "@/components/tienda/TemplatePreview";
import {
  formatPrice,
  getCategory,
  getTemplate,
  relatedTemplates,
  templates,
} from "@/lib/catalog";

export function generateStaticParams() {
  return templates.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const template = getTemplate(slug);
  if (!template) return {};
  return { title: `${template.name} — ${template.tagline}`, description: template.description };
}

const includes = [
  "Código fuente completo (HTML, CSS y JS)",
  "README y configuración de Vite",
  "Licencia para proyectos ilimitados",
  "Actualizaciones gratis para siempre",
  "14 días de garantía de reembolso",
];

export default async function TemplatePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const template = getTemplate(slug);
  if (!template) notFound();

  const category = getCategory(template.category);
  const related = relatedTemplates(template);

  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6">
      <nav aria-label="Migas de pan" className="mb-6 text-sm text-muted-foreground">
        <ol className="flex flex-wrap gap-1.5">
          <li>
            <Link href="/" className="hover:text-foreground">Inicio</Link> /
          </li>
          <li>
            <Link href={`/plantillas?categoria=${category.id}`} className="hover:text-foreground">
              {category.name}
            </Link>{" "}
            /
          </li>
          <li aria-current="page" className="text-foreground">{template.name}</li>
        </ol>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-8">
          <TemplatePreview template={template} className="rounded-3xl border border-border" />
          <section>
            <h2 className="font-display text-2xl font-semibold">Sobre esta plantilla</h2>
            <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{template.description}</p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-semibold">Características</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {template.features.map((f) => (
                <li key={f} className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3">
                  <span aria-hidden="true" className="text-tienda-accent">✓</span>
                  {f}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-3xl border border-border bg-card p-7">
            <p className="text-sm text-muted-foreground">{category.name}</p>
            <h1 className="mt-1 font-display text-4xl font-semibold tracking-tight">{template.name}</h1>
            <p className="mt-2 text-muted-foreground">{template.tagline}</p>
            <p className="mt-6 flex items-baseline gap-2">
              <span className="font-display text-4xl font-semibold">{formatPrice(template.price)}</span>
              {template.oldPrice && (
                <span className="text-lg text-muted-foreground line-through">
                  {formatPrice(template.oldPrice)}
                </span>
              )}
            </p>
            <div className="mt-6">
              <BuyButton label={`Comprar ${template.name}`} />
            </div>
            <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-border pt-5 text-center text-sm">
              <div>
                <dt className="text-muted-foreground">Páginas</dt>
                <dd className="mt-0.5 font-semibold">{template.pages}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Tamaño</dt>
                <dd className="mt-0.5 font-semibold">{template.sizeKb} KB</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Esta semana</dt>
                <dd className="mt-0.5 font-semibold">{template.salesThisWeek} ventas</dd>
              </div>
            </dl>
            <div className="mt-6 border-t border-border pt-5">
              <h2 className="text-sm font-semibold">Incluido con la compra</h2>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                {includes.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden="true" className="text-tienda-accent">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <SectionHeading
            title={`Más ${category.name.toLowerCase()}`}
            href={`/plantillas?categoria=${category.id}`}
            linkLabel="Ver todas"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((t) => (
              <TemplateCard key={t.slug} template={t} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
