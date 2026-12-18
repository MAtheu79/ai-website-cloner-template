import Link from "next/link";
import { Logo } from "@/components/tienda/Logo";

const links = [
  { href: "/plantillas", label: "Plantillas" },
  { href: "/#paquetes", label: "Paquetes" },
  { href: "/#preguntas", label: "Preguntas" },
];

export function StoreHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Logo />
        <nav aria-label="Principal" className="flex items-center gap-1 text-sm sm:gap-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hidden rounded-full px-3 py-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground sm:inline-block"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/plantillas"
            className="rounded-full bg-primary px-4 py-2 font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Ver catálogo
          </Link>
        </nav>
      </div>
    </header>
  );
}
