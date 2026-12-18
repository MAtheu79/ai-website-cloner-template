const questions = [
  {
    q: "¿Qué recibo exactamente al comprar?",
    a: "Una carpeta con HTML, CSS y JavaScript sin frameworks, un README con instrucciones y una configuración de Vite lista para arrancar. Sin cuentas ni suscripciones.",
  },
  {
    q: "¿Puedo usar una plantilla en proyectos para clientes?",
    a: "Sí. La licencia cubre proyectos ilimitados para ti o para tus clientes. Lo único que no puedes hacer es revender la plantilla tal cual como plantilla.",
  },
  {
    q: "¿Las actualizaciones tienen coste?",
    a: "No. Tu enlace de descarga siempre sirve la última versión, para siempre.",
  },
  {
    q: "¿Y si no funciona como en la demo?",
    a: "Tienes 14 días para pedir el reembolso completo, sin preguntas.",
  },
  {
    q: "¿Necesito saber programar?",
    a: "Basta con conocimientos básicos de HTML y CSS para cambiar textos, colores e imágenes. El código está comentado y ordenado.",
  },
];

export function Faq() {
  return (
    <div className="divide-y divide-border rounded-2xl border border-border bg-card">
      {questions.map((item) => (
        <details key={item.q} className="group px-6 py-5 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
            {item.q}
            <span
              aria-hidden="true"
              className="text-xl text-muted-foreground transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-3 text-muted-foreground">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
