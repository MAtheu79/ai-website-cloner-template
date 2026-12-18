import Link from "next/link";

export function SectionHeading({
  title,
  subtitle,
  href,
  linkLabel,
  id,
}: {
  title: string;
  subtitle?: string;
  href?: string;
  linkLabel?: string;
  id?: string;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h2 id={id} className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          {title}
        </h2>
        {subtitle && <p className="mt-2 max-w-xl text-muted-foreground">{subtitle}</p>}
      </div>
      {href && linkLabel && (
        <Link href={href} className="text-sm font-medium text-tienda-accent hover:underline">
          {linkLabel} →
        </Link>
      )}
    </div>
  );
}
