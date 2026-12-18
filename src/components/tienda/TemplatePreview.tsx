import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import type { Template } from "@/types/store";

const BAR_HEIGHTS = ["h-[35%]", "h-[60%]", "h-[45%]", "h-[80%]", "h-[55%]", "h-[95%]", "h-[70%]"];

/** Decorative, generated mock-up of a template, tinted by the template's hue. */
export function TemplatePreview({ template, className }: { template: Template; className?: string }) {
  const hueVar = { "--hue": template.hue } as CSSProperties;

  return (
    <div
      aria-hidden="true"
      style={hueVar}
      className={cn(
        "relative aspect-[16/10] overflow-hidden bg-[oklch(0.94_0.04_var(--hue))] p-[6%]",
        className,
      )}
    >
      <div className="flex h-full w-full overflow-hidden rounded-lg bg-white shadow-[0_12px_32px_-12px_oklch(0.3_0.08_var(--hue)/0.45)] transition-transform duration-500 group-hover:-translate-y-1">
        {template.category === "dashboard" && <DashboardMock />}
        {template.category === "tienda" && <ShopMock />}
        {template.category === "landing" && <LandingMock />}
        {template.category === "login" && <LoginMock />}
      </div>
    </div>
  );
}

function DashboardMock() {
  return (
    <>
      <div className="flex w-[18%] flex-col gap-[8%] bg-[oklch(0.3_0.06_var(--hue))] p-[4%]">
        <div className="h-[6%] w-3/4 rounded-full bg-[oklch(0.75_0.12_var(--hue))]" />
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-[4%] w-full rounded-full bg-white/25" />
        ))}
      </div>
      <div className="flex flex-1 flex-col gap-[5%] p-[4%]">
        <div className="grid h-[22%] grid-cols-3 gap-[4%]">
          {[0, 1, 2].map((i) => (
            <div key={i} className="rounded-md bg-[oklch(0.96_0.03_var(--hue))] p-[8%]">
              <div className="h-1/4 w-1/2 rounded-full bg-[oklch(0.8_0.06_var(--hue))]" />
              <div className="mt-[10%] h-1/3 w-3/4 rounded-full bg-[oklch(0.45_0.12_var(--hue))]" />
            </div>
          ))}
        </div>
        <div className="flex flex-1 items-end gap-[3%] rounded-md border border-[oklch(0.92_0.02_var(--hue))] p-[4%]">
          {BAR_HEIGHTS.map((h, i) => (
            <div
              key={i}
              className={cn(
                "flex-1 rounded-t-sm",
                h,
                i === 5 ? "bg-[oklch(0.6_0.17_var(--hue))]" : "bg-[oklch(0.85_0.07_var(--hue))]",
              )}
            />
          ))}
        </div>
      </div>
    </>
  );
}

function ShopMock() {
  return (
    <div className="flex flex-1 flex-col">
      <div className="flex h-[12%] items-center justify-between border-b border-[oklch(0.92_0.02_var(--hue))] px-[4%]">
        <div className="h-1/3 w-[18%] rounded-full bg-[oklch(0.35_0.08_var(--hue))]" />
        <div className="size-[45%] max-w-[6%] rounded-full bg-[oklch(0.6_0.17_var(--hue))]" />
      </div>
      <div className="grid flex-1 grid-cols-4 gap-[3%] p-[4%]">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <div key={i} className="flex flex-col gap-[6%]">
            <div
              className={cn(
                "flex-1 rounded-md",
                i % 3 === 0 ? "bg-[oklch(0.82_0.09_var(--hue))]" : "bg-[oklch(0.93_0.04_var(--hue))]",
              )}
            />
            <div className="h-[8%] w-3/4 rounded-full bg-[oklch(0.75_0.04_var(--hue))]" />
          </div>
        ))}
      </div>
    </div>
  );
}

function LandingMock() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-[5%] bg-gradient-to-b from-[oklch(0.97_0.03_var(--hue))] to-white px-[10%]">
      <div className="h-[5%] w-[22%] rounded-full bg-[oklch(0.85_0.08_var(--hue))]" />
      <div className="h-[9%] w-[70%] rounded-full bg-[oklch(0.3_0.06_var(--hue))]" />
      <div className="h-[9%] w-[50%] rounded-full bg-[oklch(0.3_0.06_var(--hue))]" />
      <div className="h-[4%] w-[60%] rounded-full bg-[oklch(0.85_0.03_var(--hue))]" />
      <div className="mt-[3%] flex w-full justify-center gap-[3%]">
        <div className="h-[1.4em] w-[20%] rounded-full bg-[oklch(0.6_0.17_var(--hue))]" />
        <div className="h-[1.4em] w-[16%] rounded-full border border-[oklch(0.75_0.06_var(--hue))]" />
      </div>
      <div className="mt-[4%] grid w-full grid-cols-3 gap-[4%]">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-[2.2em] rounded-md bg-[oklch(0.95_0.03_var(--hue))]" />
        ))}
      </div>
    </div>
  );
}

function LoginMock() {
  return (
    <div className="flex flex-1 items-center justify-center bg-[radial-gradient(circle_at_30%_20%,oklch(0.8_0.12_var(--hue)),oklch(0.35_0.1_var(--hue)))]">
      <div className="flex h-[78%] w-[38%] flex-col justify-center gap-[8%] rounded-xl border border-white/40 bg-white/30 p-[4%] backdrop-blur-sm">
        <div className="mx-auto size-[1.6em] rounded-full bg-white/80" />
        <div className="h-[12%] rounded-md bg-white/70" />
        <div className="h-[12%] rounded-md bg-white/70" />
        <div className="h-[12%] rounded-md bg-[oklch(0.3_0.08_var(--hue))]" />
      </div>
    </div>
  );
}
