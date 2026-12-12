"use client";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-3 px-4 py-24 text-center">
      <h1 className="font-display text-3xl font-semibold">Something went wrong</h1>
      <p className="leading-relaxed text-taupe dark:text-sand">
        MovieMind hit an unexpected error while loading this page. Your
        favourites are safe in your browser.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-2 bg-claret px-5 py-2.5 text-sm font-bold text-ivory transition-colors hover:bg-claret-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-claret dark:bg-brass dark:text-velvet dark:hover:bg-brass-bright dark:focus-visible:outline-brass-bright"
      >
        Try again
      </button>
    </div>
  );
}
