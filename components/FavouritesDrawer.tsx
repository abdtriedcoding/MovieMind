"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { useFavourites } from "@/lib/favourites";
import { posterUrl } from "./MovieCard";
import { HeartIcon, StarIcon, XMarkIcon } from "./Icons";

export function FavouritesDrawer() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { favourites, removeFavourite, clearFavourites, drawerOpen, setDrawerOpen } =
    useFavourites();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (drawerOpen && !dialog.open) dialog.showModal();
    if (!drawerOpen && dialog.open) dialog.close();
  }, [drawerOpen]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="favourites-title"
      onCancel={() => setDrawerOpen(false)}
      onClick={(event) => {
        if (event.target === event.currentTarget) setDrawerOpen(false);
      }}
      className="top-0 right-0 bottom-0 left-auto m-0 h-full max-h-none w-full max-w-md flex-col bg-white p-0 text-zinc-900 shadow-2xl open:flex dark:bg-zinc-900 dark:text-zinc-100"
    >
      <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-4 dark:border-zinc-800">
        <h2 id="favourites-title" className="text-lg font-bold">
          Your favourites{" "}
          <span className="text-sm font-normal text-zinc-500 dark:text-zinc-400">
            ({favourites.length})
          </span>
        </h2>
        <button
          type="button"
          onClick={() => setDrawerOpen(false)}
          aria-label="Close favourites"
          autoFocus
          className="inline-flex h-9 w-9 items-center justify-center rounded-full text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
        >
          <XMarkIcon className="h-5 w-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4">
        {favourites.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
            <HeartIcon className="h-10 w-10 text-zinc-300 dark:text-zinc-600" />
            <p className="font-medium">No favourites yet</p>
            <p className="max-w-xs text-sm text-zinc-500 dark:text-zinc-400">
              Tap the heart on any film to save it here. Your list is stored in
              this browser and survives reloads.
            </p>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              className="mt-2 rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              Browse films
            </button>
          </div>
        ) : (
          <ul className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {favourites.map((movie) => {
              const year = movie.releaseDate ? movie.releaseDate.slice(0, 4) : null;
              return (
                <li key={movie.id} className="flex gap-3 py-3">
                  <div className="relative h-20 w-14 shrink-0 overflow-hidden rounded-md bg-zinc-200 dark:bg-zinc-800">
                    <Image
                      src={posterUrl(movie)}
                      alt={`${movie.title} poster`}
                      fill
                      sizes="56px"
                      className="object-cover"
                      unoptimized={!movie.posterPath && !movie.backdropPath}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">{movie.title}</p>
                    <p className="mt-0.5 flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
                      {year && <span>{year}</span>}
                      {movie.voteAverage !== null && (
                        <span className="inline-flex items-center gap-1">
                          <StarIcon className="h-3.5 w-3.5 text-amber-500" />
                          {movie.voteAverage.toFixed(1)}
                        </span>
                      )}
                    </p>
                    <button
                      type="button"
                      onClick={() => removeFavourite(movie.id)}
                      aria-label={`Remove ${movie.title} from your favourites list`}
                      className="mt-1.5 text-sm font-semibold text-rose-600 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-rose-400"
                    >
                      Remove
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {favourites.length > 0 && (
        <div className="border-t border-zinc-200 px-5 py-4 dark:border-zinc-800">
          <button
            type="button"
            onClick={clearFavourites}
            className="w-full rounded-full py-2.5 text-sm font-semibold text-rose-600 ring-1 ring-rose-200 transition-colors hover:bg-rose-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-rose-400 dark:ring-rose-900 dark:hover:bg-rose-950"
          >
            Clear all favourites
          </button>
        </div>
      )}
    </dialog>
  );
}
