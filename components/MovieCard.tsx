"use client";

import Image from "next/image";
import type { Movie } from "@/lib/types";
import { genreNames } from "@/lib/categories";
import { useFavourites } from "@/lib/favourites";
import { HeartIcon, HeartSolidIcon, StarIcon } from "./Icons";

const POSTER_PLACEHOLDER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='750' viewBox='0 0 500 750'%3E%3Crect width='500' height='750' fill='%232b1219'/%3E%3Ctext x='50%25' y='50%25' fill='%23cbb59a' font-family='sans-serif' font-size='28' text-anchor='middle'%3ENo poster%3C/text%3E%3C/svg%3E";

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
    <article className="group flex h-full flex-col overflow-hidden rounded-[3px] border border-line bg-white transition-colors duration-200 hover:border-brass dark:border-line-dark dark:bg-rosewood dark:hover:border-brass/70">
      <div className="relative aspect-[2/3] overflow-hidden bg-linen dark:bg-velvet">
        <button
          type="button"
          onClick={() => onSelect(movie)}
          aria-label={`View details for ${movie.title}`}
          className="block h-full w-full focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-claret dark:focus-visible:outline-brass-bright"
        >
          <Image
            src={posterUrl(movie)}
            alt={`${movie.title} poster`}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 400px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            unoptimized={!movie.posterPath && !movie.backdropPath}
          />
        </button>
        <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 bg-velvet/85 px-1.5 py-0.5 text-xs font-bold text-brass-bright">
          <StarIcon className="h-3.5 w-3.5" />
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
          className={`absolute top-2 right-2 inline-flex h-10 w-10 items-center justify-center rounded-full shadow-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-claret dark:focus-visible:outline-brass-bright ${
            favourite
              ? "bg-claret text-ivory hover:bg-claret-deep dark:bg-brass dark:text-velvet dark:hover:bg-brass-bright"
              : "bg-paper/95 text-ink hover:text-claret dark:bg-velvet/90 dark:text-ivory dark:hover:text-brass-bright"
          }`}
        >
          {favourite ? (
            <HeartSolidIcon className="h-5 w-5" />
          ) : (
            <HeartIcon className="h-5 w-5" />
          )}
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-1 p-4">
        <h3 className="font-display text-[19px] leading-snug font-semibold">
          <button
            type="button"
            onClick={() => onSelect(movie)}
            className="text-left transition-colors hover:text-claret focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-claret dark:hover:text-brass-bright dark:focus-visible:outline-brass-bright"
          >
            {movie.title}
          </button>
        </h3>
        <p className="text-[13px] text-taupe dark:text-sand">
          {year ?? "Year unknown"}
          {movie.mediaType === "tv" ? " · Series" : ""}
        </p>
        {genres.length > 0 && (
          <p className="font-display text-[15px] text-claret italic dark:text-brass-bright">
            {genres.join(", ")}
          </p>
        )}
        <p className="mt-0.5 line-clamp-3 text-sm leading-relaxed text-ink/70 dark:text-ivory/70">
          {movie.overview || "No synopsis available."}
        </p>
        <div className="mt-auto pt-2.5">
          <button
            type="button"
            onClick={() => toggleFavourite(movie)}
            aria-pressed={favourite}
            className="text-sm font-semibold text-claret underline-offset-4 transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-claret dark:text-brass-bright dark:focus-visible:outline-brass-bright"
          >
            {favourite ? "Saved to favourites" : "Add to favourites"}
          </button>
        </div>
      </div>
    </article>
  );
}
