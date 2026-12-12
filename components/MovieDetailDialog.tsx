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
  const genres = genreNames(movie.genreIds, 6);

  const creditRows: { label: string; value: string }[] = [];
  if (movie.voteAverage !== null) {
    creditRows.push({ label: "Rating", value: `${movie.voteAverage.toFixed(1)} out of 10` });
  }
  if (movie.releaseDate) {
    creditRows.push({ label: "Released", value: movie.releaseDate });
  }
  creditRows.push({
    label: "Format",
    value: movie.mediaType === "tv" ? "Series" : "Film",
  });

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="movie-detail-title"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="m-auto w-[calc(100vw-2rem)] max-w-2xl overflow-hidden rounded-[4px] border border-brass/50 bg-paper p-0 text-ink shadow-2xl dark:bg-rosewood dark:text-ivory"
    >
      <div className="relative aspect-video bg-linen dark:bg-velvet">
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
          className="absolute top-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-velvet/70 text-ivory transition-colors hover:bg-velvet focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass-bright"
        >
          <XMarkIcon className="h-5 w-5" />
        </button>
      </div>

      <div className="p-5 sm:p-7">
        <h2 id="movie-detail-title" className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          {movie.title}
        </h2>
        {genres.length > 0 && (
          <p className="mt-2 font-display text-[17px] text-claret italic dark:text-brass-bright">
            {genres.join(", ")}
          </p>
        )}
        <p className="mt-4 leading-relaxed text-ink/80 dark:text-ivory/85">
          {movie.overview || "No synopsis available for this title yet."}
        </p>

        <dl className="mt-6">
          {creditRows.map((row) => (
            <div
              key={row.label}
              className="flex items-baseline justify-between gap-6 border-t border-line py-2.5 dark:border-line-dark"
            >
              <dt className="text-sm text-taupe dark:text-sand">{row.label}</dt>
              <dd className="inline-flex items-center gap-1.5 text-[15px] font-semibold">
                {row.label === "Rating" && <StarIcon className="h-4 w-4 text-brass" />}
                {row.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-7 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => toggleFavourite(movie)}
            aria-pressed={favourite}
            className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-claret dark:focus-visible:outline-brass-bright ${
              favourite
                ? "bg-claret text-ivory hover:bg-claret-deep dark:bg-brass dark:text-velvet dark:hover:bg-brass-bright"
                : "bg-claret text-ivory hover:bg-claret-deep dark:bg-brass dark:text-velvet dark:hover:bg-brass-bright"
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
            className="inline-flex items-center px-5 py-2.5 text-sm font-semibold text-ink ring-1 ring-ink/30 transition-colors hover:bg-linen focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-claret dark:text-ivory dark:ring-ivory/40 dark:hover:bg-ivory/10 dark:focus-visible:outline-brass-bright"
          >
            Close
          </button>
        </div>
      </div>
    </dialog>
  );
}
