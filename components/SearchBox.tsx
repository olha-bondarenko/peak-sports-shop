"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useUpdateSearchParams } from "@/hooks/useUpdateSearchParams";

const DEBOUNCE_MS = 300;

export function SearchBox() {
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get("q") ?? "";
  const { update, isPending } = useUpdateSearchParams();

  const [value, setValue] = useState(urlQuery);
  const lastSent = useRef(urlQuery);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const isTyping = document.activeElement === inputRef.current;
    if (urlQuery !== lastSent.current && !isTyping) {
      lastSent.current = urlQuery;
      setValue(urlQuery);
    }
  }, [urlQuery]);

  // Debounce: wait until typing pauses, then update the URL once.
  useEffect(() => {
    const trimmed = value.trim();
    if (trimmed === lastSent.current) return;
    const timer = setTimeout(() => {
      lastSent.current = trimmed;
      update({ q: trimmed }, { replace: true });
    }, DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [value, update]);

  return (
    <div role="search" className="flex flex-col gap-1">
      <label htmlFor="product-search" className="text-sm font-medium">
        Search
        <span aria-hidden="true" className="ml-2 text-xs font-normal text-zinc-500">
          {isPending ? "Updating…" : ""}
        </span>
      </label>
      <input
        ref={inputRef}
        id="product-search"
        type="search"
        placeholder="Product, brand or category"
        autoComplete="off"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="h-10 w-full rounded-md border border-zinc-300 bg-white px-3 sm:w-72 dark:border-zinc-700 dark:bg-zinc-900"
      />
    </div>
  );
}
