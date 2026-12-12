"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { useFavourites } from "@/lib/favourites";
import { posterUrl } from "./MovieCard";
import { HeartIcon, StarIcon, XMarkIcon } from "./Icons";

/**
 * The favourites drawer is always dressed as the velvet auditorium panel,
 * in both colour themes, so it reads as a deliberate destination.
 */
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
      className="top-0 right-0 bottom-0 left-auto m-0 h-full max-h-none w-full max-w-md flex-col border-l-2 border-brass/60 bg-[linear-gradient(180deg,#2b0f16_0%,#1d0d12_100%)] p-0 text-ivory shadow-2xl open:flex"
    >
      <div className="flex items-center justify-between border-b border-brass/30 px-5 py-4">
        <h2 id="favourites-title" className="font-display text-xl font-semibold">
          Your favourites{" "}
          <span className="text-base font-normal text-sand">({favourites.length})</span>
        </h2>
        <button
          type="button"
          onClick={() => setDrawerOpen(false)}
          aria-label="Close favourites"
          autoFocus
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-sand transition-colors hover:text-brass-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass-bright"
        >
          <XMarkIcon className="h-5 w-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4">
        {favourites.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
            <HeartIcon className="h-10 w-10 text-brass/50" />
            <p className="font-display text-xl font-semibold">No favourites yet</p>
            <p className="max-w-xs text-sm leading-relaxed text-sand">
              Tap the heart on any film to save it here. Your list is stored in
              this browser and survives reloads.
            </p>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              className="mt-2 bg-brass px-4 py-2 text-sm font-bold text-velvet transition-colors hover:bg-brass-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass-bright"
            >
              Browse films
            </button>
          </div>
        ) : (
          <ul className="divide-y divide-brass/15">
            {favourites.map((movie) => {
              const year = movie.releaseDate ? movie.releaseDate.slice(0, 4) : null;
              return (
                <li key={movie.id} className="flex gap-3 py-3">
                  <div className="relative h-20 w-14 shrink-0 overflow-hidden bg-curtain">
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
                    <p className="truncate font-display text-[17px] font-semibold">{movie.title}</p>
                    <p className="mt-0.5 flex items-center gap-2 text-sm text-sand">
                      {year && <span>{year}</span>}
                      {movie.voteAverage !== null && (
                        <span className="inline-flex items-center gap-1 text-brass-bright">
                          <StarIcon className="h-3.5 w-3.5" />
                          {movie.voteAverage.toFixed(1)}
                        </span>
                      )}
                    </p>
                    <button
                      type="button"
                      onClick={() => removeFavourite(movie.id)}
                      aria-label={`Remove ${movie.title} from your favourites list`}
                      className="mt-1.5 text-sm font-semibold text-brass-bright underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass-bright"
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
        <div className="border-t border-brass/30 px-5 py-4">
          <button
            type="button"
            onClick={clearFavourites}
            className="w-full border border-brass/50 py-2.5 text-sm font-bold text-brass-bright transition-colors hover:bg-brass/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass-bright"
          >
            Clear all favourites
          </button>
        </div>
      )}
    </dialog>
  );
}
