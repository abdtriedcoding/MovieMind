export default function Loading() {
  return (
    <div aria-busy="true">
      <p className="sr-only" role="status">
        Loading movies…
      </p>
      <div className="relative min-h-[26rem] bg-zinc-200 dark:bg-zinc-800">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="h-6 w-32 animate-pulse rounded-full bg-zinc-300 dark:bg-zinc-700" />
          <div className="mt-4 h-12 w-2/3 max-w-xl animate-pulse rounded-lg bg-zinc-300 dark:bg-zinc-700" />
          <div className="mt-4 h-5 w-1/2 max-w-md animate-pulse rounded bg-zinc-300 dark:bg-zinc-700" />
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800">
              <div className="aspect-[2/3] animate-pulse bg-zinc-200 dark:bg-zinc-800" />
              <div className="space-y-2 p-4">
                <div className="h-4 w-3/4 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
                <div className="h-3 w-1/2 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
                <div className="h-3 w-full animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
