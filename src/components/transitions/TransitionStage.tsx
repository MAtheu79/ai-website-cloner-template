import type { ReactNode } from "react";
import type { ScreenTransition } from "@/hooks/useScreenTransition";
import { cn } from "@/lib/utils";

interface TransitionStageProps {
  transition: ScreenTransition;
  className?: string;
  children: ReactNode;
}

/** Clipping frame for useScreenTransition. Size it with `className`. */
export function TransitionStage({ transition, className, children }: TransitionStageProps) {
  const { setStage, setLive } = transition;
  return (
    <div ref={setStage} className={cn("relative isolate overflow-hidden", className)}>
      <div ref={setLive} className="h-full">
        {children}
      </div>
    </div>
  );
}
