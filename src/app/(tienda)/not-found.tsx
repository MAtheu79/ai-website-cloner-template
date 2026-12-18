import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="font-display text-6xl font-semibold text-tienda-accent">404</p>
      <h1 className="mt-4 font-display text-3xl font-semibold">Esta página no existe</h1>
      <p className="mt-3 text-muted-foreground">Puede que la plantilla se haya movido o que el enlace esté mal.</p>
      <Link
        href="/plantillas"
        className="mt-8 inline-block rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground"
      >
        Ir al catálogo
      </Link>
    </div>
  );
}
