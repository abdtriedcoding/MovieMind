"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Movie } from "@/lib/types";
import { genreNames } from "@/lib/categories";
import { useFavourites } from "@/lib/favourites";
import { backdropUrl } from "./MovieCard";
import { HeartIcon, HeartSolidIcon, StarIcon, XMarkIcon } from "./Icons";

interface MovieDetailDialogProps {
  movie: Movie | null;
  onClose: () => void;
}

export function MovieDetailDialog({ movie, onClose }: MovieDetailDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { isFavourite, toggleFavourite } = useFavourites();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (movie && !dialog.open) {
      dialog.showModal();
    } else if (!movie && dialog.open) {
      dialog.close();
    }
  }, [movie]);

  if (!movie) return null;

  const favourite = isFavourite(movie.id);
  const year = movie.releaseDate ? movie.releaseDate.slice(0, 4) : null;
  const genres = genreNames(movie.genreIds, 6);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="movie-detail-title"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="m-auto w-[calc(100vw-2rem)] max-w-2xl overflow-hidden rounded-2xl bg-white p-0 text-zinc-900 shadow-2xl dark:bg-zinc-900 dark:text-zinc-100"
    >
      <div className="relative aspect-video bg-zinc-200 dark:bg-zinc-800">
        <Image
          src={backdropUrl(movie)}
          alt={`${movie.title} backdrop`}
          fill
          sizes="(max-width: 768px) 100vw, 672px"
          className="object-cover"
          unoptimized={!movie.backdropPath && !movie.posterPath}
        />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close details"
          autoFocus
          className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <XMarkIcon className="h-5 w-5" />
        </button>
      </div>

      <div className="p-5 sm:p-6">
        <h2 id="movie-detail-title" className="text-2xl font-bold tracking-tight">
          {movie.title}
        </h2>
        <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-zinc-500 dark:text-zinc-400">
          {movie.voteAverage !== null && (
            <span className="inline-flex items-center gap-1 font-semibold text-zinc-700 dark:text-zinc-200">
              <StarIcon className="h-4 w-4 text-amber-500" />
              {movie.voteAverage.toFixed(1)}
              <span className="font-normal text-zinc-500 dark:text-zinc-400">/ 10 rating</span>
            </span>
          )}
          {year && <span>Released {movie.releaseDate}</span>}
          <span>{movie.mediaType === "tv" ? "TV show" : "Film"}</span>
        </p>
        <p className="mt-4 leading-relaxed text-zinc-700 dark:text-zinc-300">
          {movie.overview || "No synopsis available for this title yet."}
        </p>
        {genres.length > 0 && (
          <ul aria-label="Genres" className="mt-4 flex flex-wrap gap-2">
            {genres.map((genre) => (
              <li
                key={genre}
                className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
              >
                {genre}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => toggleFavourite(movie)}
            aria-pressed={favourite}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
              favourite
                ? "bg-rose-600 text-white hover:bg-rose-500"
                : "bg-blue-600 text-white hover:bg-blue-500"
            }`}
          >
            {favourite ? (
              <HeartSolidIcon className="h-4 w-4" />
            ) : (
              <HeartIcon className="h-4 w-4" />
            )}
            {favourite ? "Saved to favourites" : "Add to favourites"}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center rounded-full px-5 py-2.5 text-sm font-semibold text-zinc-700 ring-1 ring-zinc-300 transition-colors hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-zinc-200 dark:ring-zinc-700 dark:hover:bg-zinc-800"
          >
            Close
          </button>
        </div>
      </div>
    </dialog>
  );
}
