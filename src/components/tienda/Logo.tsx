import Link from "next/link";
import { STORE_NAME } from "@/lib/catalog";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label={`${STORE_NAME}, inicio`}>
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
        <rect width="32" height="32" rx="8" className="fill-tienda-ink" />
        <path
          d="M8 24V8m8 16V8m8 16V8M8 12h16M8 20h16"
          className="stroke-tienda-accent"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
      <span className="font-display text-xl font-semibold tracking-tight">{STORE_NAME}</span>
    </Link>
  );
}
