import Link from "next/link";
import { Logo } from "@/components/tienda/Logo";
import { categories, STORE_NAME } from "@/lib/catalog";

export function StoreFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-secondary/50">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[2fr_1fr_1fr]">
        <div className="space-y-3">
          <Logo />
          <p className="max-w-sm text-sm text-muted-foreground">
            Plantillas web en HTML, CSS y JavaScript para que entregues proyectos a tus clientes
            en días, no en semanas.
          </p>
        </div>
        <div>
          <h2 className="mb-3 text-sm font-semibold">Categorías</h2>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {categories.map((c) => (
              <li key={c.id}>
                <Link href={`/plantillas?categoria=${c.id}`} className="hover:text-foreground">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-3 text-sm font-semibold">Ayuda</h2>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              <Link href="/#preguntas" className="hover:text-foreground">
                Preguntas frecuentes
              </Link>
            </li>
            <li>
              <Link href="/#paquetes" className="hover:text-foreground">
                Paquetes con descuento
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {STORE_NAME}. Productos de ejemplo.
      </div>
    </footer>
  );
}
