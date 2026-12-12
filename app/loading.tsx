export default function Loading() {
  return (
    <div aria-busy="true">
      <p className="sr-only" role="status">
        Loading movies…
      </p>
      <div className="relative min-h-[30rem] bg-[linear-gradient(108deg,#240811_0%,#521222_52%,#33101b_100%)]">
        <div className="mx-auto max-w-7xl px-7 py-20 sm:px-12 lg:px-14">
          <div className="h-7 w-36 animate-pulse border border-brass/40" />
          <div className="mt-5 h-16 w-2/3 max-w-xl animate-pulse bg-ivory/15" />
          <div className="mt-5 h-5 w-1/2 max-w-md animate-pulse bg-ivory/10" />
          <div className="mt-8 flex gap-3">
            <div className="h-12 w-36 animate-pulse bg-brass/30" />
            <div className="h-12 w-44 animate-pulse border border-ivory/25" />
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="h-10 w-48 animate-pulse bg-linen dark:bg-curtain/60" />
        <div className="mt-9 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="overflow-hidden rounded-[3px] border border-line dark:border-line-dark">
              <div className="aspect-[2/3] animate-pulse bg-linen dark:bg-rosewood" />
              <div className="space-y-2 p-4">
                <div className="h-5 w-3/4 animate-pulse bg-linen dark:bg-rosewood" />
                <div className="h-3 w-1/2 animate-pulse bg-linen dark:bg-rosewood" />
                <div className="h-3 w-full animate-pulse bg-linen dark:bg-rosewood" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
