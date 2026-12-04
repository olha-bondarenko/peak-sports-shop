"use client";

import { createContext, use, useTransition } from "react";
import type { ReactNode, TransitionStartFunction } from "react";

type FiltersTransition = {
  isPending: boolean;
  startTransition: TransitionStartFunction;
};

const FiltersTransitionContext = createContext<FiltersTransition | null>(null);

export function FiltersTransitionProvider({ children }: { children: ReactNode }) {
  const [isPending, startTransition] = useTransition();
  return (
    <FiltersTransitionContext value={{ isPending, startTransition }}>
      {children}
    </FiltersTransitionContext>
  );
}

export function useFiltersTransition(): FiltersTransition {
  const value = use(FiltersTransitionContext);
  if (!value) throw new Error("useFiltersTransition must be used inside <FiltersTransitionProvider>");
  return value;
}

export function PendingResults({ children }: { children: ReactNode }) {
  const { isPending } = useFiltersTransition();
  return (
    <div
      aria-busy={isPending}
      className={`transition-opacity duration-200 ${isPending ? "opacity-50" : "opacity-100"}`}
    >
      {children}
    </div>
  );
}
