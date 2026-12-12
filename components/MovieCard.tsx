"use client";

import Image from "next/image";
import type { Movie } from "@/lib/types";
import { genreNames } from "@/lib/categories";
import { useFavourites } from "@/lib/favourites";
import { HeartIcon, HeartSolidIcon, StarIcon } from "./Icons";

const POSTER_PLACEHOLDER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='750' viewBox='0 0 500 750'%3E%3Crect width='500' height='750' fill='%2327272a'/%3E%3Ctext x='50%25' y='50%25' fill='%23a1a1aa' font-family='sans-serif' font-size='28' text-anchor='middle'%3ENo poster%3C/text%3E%3C/svg%3E";

export function posterUrl(movie: Movie, width: "w500" | "original" = "w500"): string {
  const path = movie.posterPath ?? movie.backdropPath;
  return path ? `https://image.tmdb.org/t/p/${width}${path}` : POSTER_PLACEHOLDER;
}

export function backdropUrl(movie: Movie, width: "w780" | "w1280" | "original" = "w1280"): string {
  const path = movie.backdropPath ?? movie.posterPath;
  return path ? `https://image.tmdb.org/t/p/${width}${path}` : POSTER_PLACEHOLDER;
}

interface MovieCardProps {
  movie: Movie;
  onSelect: (movie: Movie) => void;
}

export function MovieCard({ movie, onSelect }: MovieCardProps) {
  const { isFavourite, toggleFavourite } = useFavourites();
  const favourite = isFavourite(movie.id);
  const year = movie.releaseDate ? movie.releaseDate.slice(0, 4) : null;
  const genres = genreNames(movie.genreIds);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
      <div className="relative aspect-[2/3] overflow-hidden bg-zinc-200 dark:bg-zinc-800">
        <button
          type="button"
          onClick={() => onSelect(movie)}
          aria-label={`View details for ${movie.title}`}
          className="block h-full w-full focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-600"
        >
          <Image
            src={posterUrl(movie)}
            alt={`${movie.title} poster`}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 400px"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            unoptimized={!movie.posterPath && !movie.backdropPath}
          />
        </button>
        <span className="absolute top-2 left-2 inline-flex items-center gap-1 rounded-full bg-black/75 px-2 py-0.5 text-xs font-semibold text-white">
          <StarIcon className="h-3.5 w-3.5 text-amber-400" />
          {movie.voteAverage !== null ? movie.voteAverage.toFixed(1) : "NR"}
          <span className="sr-only">out of 10</span>
        </span>
        <button
          type="button"
          onClick={() => toggleFavourite(movie)}
          aria-pressed={favourite}
          aria-label={
            favourite
              ? `Remove ${movie.title} from favourites`
              : `Add ${movie.title} to favourites`
          }
          className={`absolute top-2 right-2 inline-flex h-9 w-9 items-center justify-center rounded-full shadow-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
            favourite
              ? "bg-rose-600 text-white hover:bg-rose-500"
              : "bg-white/90 text-zinc-700 hover:bg-white hover:text-rose-600 dark:bg-zinc-900/90 dark:text-zinc-200"
          }`}
        >
          {favourite ? (
            <HeartSolidIcon className="h-5 w-5" />
          ) : (
            <HeartIcon className="h-5 w-5" />
          )}
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <h3 className="text-base leading-snug font-semibold">
          <button
            type="button"
            onClick={() => onSelect(movie)}
            className="text-left hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:hover:text-blue-300"
          >
            {movie.title}
          </button>
        </h3>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          {year ?? "Year unknown"}
          {genres.length > 0 && <> · {genres.join(", ")}</>}
          {movie.mediaType === "tv" && " · TV"}
        </p>
        <p className="line-clamp-3 text-sm text-zinc-600 dark:text-zinc-300">
          {movie.overview || "No synopsis available."}
        </p>
        <div className="mt-auto pt-2">
          <button
            type="button"
            onClick={() => toggleFavourite(movie)}
            aria-pressed={favourite}
            className="text-sm font-semibold text-blue-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-blue-300"
          >
            {favourite ? "Saved to favourites" : "Add to favourites"}
          </button>
        </div>
      </div>
    </article>
  );
}
