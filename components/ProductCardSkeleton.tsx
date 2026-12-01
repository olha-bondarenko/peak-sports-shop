const DESCRIPTION_LINE_WIDTHS = ["w-full", "w-11/12", "w-full", "w-10/12", "w-1/2"];

// Spacing and line heights match ProductCard to limit layout shift.
export function ProductCardSkeleton() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-lg border border-zinc-200 bg-white motion-safe:animate-pulse dark:border-zinc-800 dark:bg-zinc-900">
      <div className="aspect-square bg-zinc-200 dark:bg-zinc-800" />
      <div className="flex flex-1 flex-col p-5">
        <div className="flex h-7 items-center">
          <div className="h-5 w-1/2 rounded bg-zinc-200 dark:bg-zinc-800" />
        </div>
        <div className="mt-2 mb-4">
          {DESCRIPTION_LINE_WIDTHS.map((width, index) => (
            <div key={index} className="flex h-5 items-center">
              <div className={`h-3 rounded bg-zinc-200 dark:bg-zinc-800 ${width}`} />
            </div>
          ))}
        </div>
        <div className="mt-auto flex h-6 items-center">
          <div className="h-4 w-16 rounded bg-zinc-200 dark:bg-zinc-800" />
        </div>
        <div className="mt-1 flex h-5 items-center">
          <div className="h-3 w-36 rounded bg-zinc-200 dark:bg-zinc-800" />
        </div>
      </div>
    </div>
  );
}
