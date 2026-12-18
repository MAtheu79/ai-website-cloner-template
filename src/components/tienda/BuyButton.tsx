"use client";

import { useState } from "react";

export function BuyButton({ label }: { label: string }) {
  const [clicked, setClicked] = useState(false);

  return (
    <div>
      <button
        type="button"
        onClick={() => setClicked(true)}
        className="w-full rounded-full bg-tienda-accent px-6 py-3.5 font-medium text-white transition-opacity hover:opacity-90 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
      >
        {label}
      </button>
      <p role="status" className="mt-2 min-h-5 text-center text-sm text-muted-foreground">
        {clicked ? "El pago todavía no está activo: esta tienda es una demo." : ""}
      </p>
    </div>
  );
}
