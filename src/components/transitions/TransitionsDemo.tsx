"use client";

import { useState, type MouseEvent, type ReactNode } from "react";
import { ArrowLeft, Clock, MapPin, RotateCcw } from "lucide-react";
import { useMorph } from "@/hooks/useMorph";
import { useScreenTransition } from "@/hooks/useScreenTransition";
import { TransitionStage } from "@/components/transitions/TransitionStage";
import { cn } from "@/lib/utils";

interface Destination {
  id: string;
  name: string;
  country: string;
  days: number;
  gradient: string;
  color: string;
  blurb: string;
  spots: string[];
}

const DESTINATIONS: Destination[] = [
  {
    id: "lisboa",
    name: "Lisboa",
    country: "Portugal",
    days: 3,
    gradient: "from-amber-300 to-orange-500",
    color: "#f59e0b",
    blurb: "Tranvías amarillos, miradores y pastéis de nata recién hechos.",
    spots: ["Alfama", "Belém", "LX Factory"],
  },
  {
    id: "kioto",
    name: "Kioto",
    country: "Japón",
    days: 5,
    gradient: "from-teal-300 to-emerald-600",
    color: "#10b981",
    blurb: "Templos, jardines de musgo y el bosque de bambú de Arashiyama.",
    spots: ["Fushimi Inari", "Gion", "Arashiyama"],
  },
  {
    id: "oaxaca",
    name: "Oaxaca",
    country: "México",
    days: 4,
    gradient: "from-rose-300 to-fuchsia-600",
    color: "#e11d48",
    blurb: "Mercados, mezcal y las ruinas de Monte Albán al atardecer.",
    spots: ["Monte Albán", "Hierve el Agua", "Mercado 20 de Nov."],
  },
];

type MorphMode = "shared" | "container";

function Section({ title, kicker, children }: { title: string; kicker: string; children: ReactNode }) {
  return (
    <section className="space-y-4">
      <div>
        <p className="font-mono text-xs uppercase tracking-wider text-gh-accent">{kicker}</p>
        <h2 className="text-2xl font-semibold text-balance">{title}</h2>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">{children}</div>
    </section>
  );
}

function DemoCard({
  name,
  spec,
  prompt,
  actions,
  children,
}: {
  name: string;
  spec: string;
  prompt: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  return (
    <article className="flex min-w-0 flex-col gap-3 rounded-xl border border-gh-border bg-card p-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-lg font-semibold">{name}</h3>
        <span className="font-mono text-xs text-gh-fg-muted">{spec}</span>
      </div>
      {children}
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
      <p className="rounded-md bg-gh-canvas px-3 py-2 font-mono text-xs leading-relaxed text-gh-fg-muted">{prompt}</p>
    </article>
  );
}

function ActionButton({ active, onClick, children }: { active?: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-md border border-gh-border px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-gh-accent",
        active ? "bg-foreground text-background" : "bg-gh-btn-bg hover:bg-muted",
      )}
    >
      {children}
    </button>
  );
}

/* ---------- Espacial: shared element + container transform ---------- */

function MorphDemo({ mode }: { mode: MorphMode }) {
  const morph = useMorph();
  const [openId, setOpenId] = useState<string | null>(null);
  const open = DESTINATIONS.find((d) => d.id === openId) ?? null;
  const key = (d: Destination) => `${mode}-${d.id}`;

  const go = (d: Destination | null, from: Destination) =>
    morph(key(from), () => setOpenId(d?.id ?? null), mode === "container" ? { contentDelay: 220 } : {});

  if (open) {
    const isContainer = mode === "container";
    return (
      <div
        data-morph={isContainer ? key(open) : undefined}
        className={cn("flex h-full flex-col overflow-hidden", isContainer && "rounded-none bg-muted")}
      >
        <div
          data-morph={isContainer ? undefined : key(open)}
          className={cn("relative h-44 shrink-0 bg-gradient-to-br", open.gradient)}
        >
          <button
            type="button"
            onClick={() => go(null, open)}
            aria-label="Volver a destinos"
            data-morph-content
            className="absolute left-3 top-3 rounded-full bg-black/30 p-2 text-white backdrop-blur focus-visible:outline-2 focus-visible:outline-white"
          >
            <ArrowLeft className="size-4" />
          </button>
          <h4 data-morph-content className="absolute bottom-3 left-4 text-3xl font-bold text-zinc-900">
            {open.name}
          </h4>
        </div>
        <div
          data-morph-content
          className={cn(
            "space-y-3 p-4",
            !isContainer && "animate-in fade-in slide-in-from-bottom-2 duration-300 motion-reduce:animate-none",
          )}
        >
          <p className="flex items-center gap-3 text-sm text-gh-fg-muted">
            <span className="flex items-center gap-1">
              <MapPin className="size-3.5" /> {open.country}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="size-3.5" /> {open.days} días
            </span>
          </p>
          <p className="text-sm">{open.blurb}</p>
          <ul className="space-y-2">
            {open.spots.map((s) => (
              <li key={s} className="rounded-md bg-gh-canvas px-3 py-2 text-sm">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2 p-3">
      <p className="px-1 text-sm font-semibold">Destinos</p>
      {DESTINATIONS.map((d) => (
        <button
          key={d.id}
          type="button"
          onClick={() => go(d, d)}
          data-morph={mode === "container" ? key(d) : undefined}
          className="flex w-full items-center gap-3 rounded-xl bg-muted p-2.5 text-left transition-colors hover:bg-gh-btn-bg focus-visible:outline-2 focus-visible:outline-gh-accent"
        >
          <span
            data-morph={mode === "shared" ? key(d) : undefined}
            className={cn("size-12 shrink-0 rounded-lg bg-gradient-to-br", d.gradient)}
          />
          <span className="min-w-0">
            <span className="block font-medium">{d.name}</span>
            <span className="block text-xs text-gh-fg-muted">
              {d.days} días · {d.country}
            </span>
          </span>
        </button>
      ))}
    </div>
  );
}

/* ---------- Espacial: zoom + 3D flip ---------- */

function PassFront({ d }: { d: Destination }) {
  return (
    <div className={cn("flex h-full flex-col justify-between bg-gradient-to-br p-5 text-zinc-900", d.gradient)}>
      <p className="font-mono text-xs uppercase tracking-wider">Tarjeta de embarque</p>
      <div>
        <p className="text-4xl font-bold">{d.name}</p>
        <p className="text-sm">
          {d.country} · {d.days} días
        </p>
      </div>
    </div>
  );
}

function PassBack({ d }: { d: Destination }) {
  return (
    <div className="flex h-full flex-col gap-3 bg-muted p-5">
      <p className="font-mono text-xs uppercase tracking-wider text-gh-fg-muted">Itinerario · {d.name}</p>
      <ol className="space-y-2 text-sm">
        {d.spots.map((s, i) => (
          <li key={s} className="flex gap-3 rounded-md bg-gh-canvas px-3 py-2">
            <span className="font-mono text-gh-fg-muted">Día {i + 1}</span>
            {s}
          </li>
        ))}
      </ol>
    </div>
  );
}

function ZoomDemo() {
  const t = useScreenTransition();
  const [index, setIndex] = useState(0);
  const [inside, setInside] = useState(false);
  const d = DESTINATIONS[index];
  return (
    <DemoCard
      name="Zoom"
      spec="300 ms · ease-out"
      prompt="Zoom-in: la nueva pantalla entra con scale 0.92→1 y fade"
      actions={
        <>
          <ActionButton onClick={() => t.run("zoom", () => setInside((v) => !v), { reverse: inside })}>
            {inside ? "Salir" : "Entrar"}
          </ActionButton>
          <ActionButton
            onClick={() => t.run("zoom", () => setIndex((i) => (i + 1) % DESTINATIONS.length))}
          >
            Siguiente destino
          </ActionButton>
        </>
      }
    >
      <TransitionStage transition={t} className="h-64 rounded-lg">
        {inside ? <PassBack d={d} /> : <PassFront d={d} />}
      </TransitionStage>
    </DemoCard>
  );
}

function FlipDemo() {
  const t = useScreenTransition();
  const [back, setBack] = useState(false);
  const d = DESTINATIONS[1];
  return (
    <DemoCard
      name="3D flip"
      spec="500 ms · ease-in → ease-out"
      prompt="Flip 3D en el eje Y, perspective 1000px, 500 ms"
      actions={
        <ActionButton onClick={() => t.run("flip", () => setBack((v) => !v), { reverse: back })}>
          <span className="inline-flex items-center gap-1.5">
            <RotateCcw className="size-3.5" /> Girar
          </span>
        </ActionButton>
      }
    >
      <TransitionStage transition={t} className="h-64 rounded-lg">
        {back ? <PassBack d={d} /> : <PassFront d={d} />}
      </TransitionStage>
    </DemoCard>
  );
}

/* ---------- Máscara: circular reveal + wipe ---------- */

function CircleDemo() {
  const t = useScreenTransition();
  const [night, setNight] = useState(false);

  const toggle = (e: MouseEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const origin = { x: e.clientX - box.left, y: e.clientY - box.top };
    t.run("circle", () => setNight((v) => !v), { origin });
  };

  return (
    <DemoCard
      name="Circular reveal"
      spec="520 ms · ease-in-out"
      prompt="Reveal circular con clip-path que se expande desde el punto del clic"
      actions={<ActionButton onClick={() => t.run("circle", () => setNight((v) => !v))}>Desde el centro</ActionButton>}
    >
      <div onClick={toggle} className="cursor-pointer" title="Haz clic en cualquier punto">
        <TransitionStage transition={t} className="h-64 rounded-lg">
          <div
            className={cn(
              "flex h-full flex-col justify-between p-5",
              night ? "bg-indigo-950 text-indigo-100" : "bg-amber-100 text-amber-950",
            )}
          >
            <p className="font-mono text-xs uppercase tracking-wider">{night ? "Modo noche" : "Modo día"}</p>
            <div>
              <p className="text-4xl font-bold">{night ? "22:40" : "09:15"}</p>
              <p className="text-sm opacity-80">Haz clic en cualquier punto: el círculo nace ahí.</p>
            </div>
          </div>
        </TransitionStage>
      </div>
    </DemoCard>
  );
}

function WipeDemo() {
  const t = useScreenTransition();
  const [index, setIndex] = useState(0);
  const d = DESTINATIONS[index];
  const step = (delta: 1 | -1) => {
    const next = (index + delta + DESTINATIONS.length) % DESTINATIONS.length;
    t.run("wipe", () => setIndex(next), { reverse: delta < 0, color: DESTINATIONS[next].color });
  };
  return (
    <DemoCard
      name="Wipe"
      spec="600 ms · ease-in-out"
      prompt="Wipe horizontal: una barra de color barre la pantalla y descubre la nueva"
      actions={
        <>
          <ActionButton onClick={() => step(-1)}>Anterior</ActionButton>
          <ActionButton onClick={() => step(1)}>Siguiente</ActionButton>
        </>
      }
    >
      <TransitionStage transition={t} className="h-64 rounded-lg">
        <div className="flex h-full flex-col justify-end gap-2 bg-muted p-5">
          <p className="font-mono text-xs uppercase tracking-wider text-gh-fg-muted">
            {String(index + 1).padStart(2, "0")} / {String(DESTINATIONS.length).padStart(2, "0")}
          </p>
          <p className="text-4xl font-bold">{d.name}</p>
          <p className="max-w-sm text-sm text-gh-fg-muted">{d.blurb}</p>
        </div>
      </TransitionStage>
    </DemoCard>
  );
}

/* ---------- Page ---------- */

export function TransitionsDemo() {
  const [mode, setMode] = useState<MorphMode>("shared");
  return (
    <main className="mx-auto w-full max-w-[1100px] space-y-12 px-4 py-10">
      <header className="space-y-3">
        <p className="font-mono text-xs uppercase tracking-wider text-gh-accent">screen-transitions</p>
        <h1 className="text-4xl font-bold text-balance">Transiciones espaciales y de máscara</h1>
        <p className="max-w-2xl text-gh-fg-muted">
          Seis transiciones listas para reutilizar: <code className="font-mono text-sm">useMorph</code> para
          elementos compartidos y <code className="font-mono text-sm">useScreenTransition</code> para cambios de
          pantalla. Sin dependencias extra y respetando «reducir movimiento».
        </p>
      </header>

      <Section kicker="Espacial" title="El elemento viaja de una pantalla a otra">
        <DemoCard
          name={mode === "shared" ? "Shared element" : "Container transform"}
          spec="450 ms · emphasized"
          prompt={
            mode === "shared"
              ? "Shared element transition: la imagen de la card se transforma en el hero de la página de detalle"
              : "Container transform de Material: la card se expande hasta ocupar toda la pantalla"
          }
          actions={
            <>
              <ActionButton active={mode === "shared"} onClick={() => setMode("shared")}>
                Shared element
              </ActionButton>
              <ActionButton active={mode === "container"} onClick={() => setMode("container")}>
                Container transform
              </ActionButton>
            </>
          }
        >
          <div className="relative h-[420px] overflow-hidden rounded-lg bg-gh-canvas">
            <MorphDemo key={mode} mode={mode} />
          </div>
        </DemoCard>
        <div className="grid gap-6">
          <ZoomDemo />
          <FlipDemo />
        </div>
      </Section>

      <Section kicker="Máscara" title="La pantalla nueva se descubre a través de una forma">
        <CircleDemo />
        <WipeDemo />
      </Section>
    </main>
  );
}
