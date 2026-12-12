"use client";

import Image from "next/image";
import type { Movie } from "@/lib/types";
import { genreNames } from "@/lib/categories";
import { useFavourites } from "@/lib/favourites";
import { backdropUrl } from "./MovieCard";
import { HeartIcon, HeartSolidIcon, StarIcon } from "./Icons";

interface HeroProps {
  movie: Movie;
  onSelect: (movie: Movie) => void;
}

export function Hero({ movie, onSelect }: HeroProps) {
  const { isFavourite, toggleFavourite } = useFavourites();
  const favourite = isFavourite(movie.id);
  const year = movie.releaseDate ? movie.releaseDate.slice(0, 4) : null;
  const genres = genreNames(movie.genreIds, 4);

  return (
    <section aria-label={`Featured: ${movie.title}`} className="relative isolate overflow-hidden bg-zinc-950 text-white">
      <div className="absolute inset-0 -z-10">
        <Image
          src={backdropUrl(movie)}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-top"
          unoptimized={!movie.backdropPath && !movie.posterPath}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      </div>

      <div className="mx-auto flex min-h-[26rem] max-w-7xl flex-col justify-end px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="max-w-2xl">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold tracking-wide uppercase">
            Featured {movie.mediaType === "tv" ? "show" : "film"}
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">
            {movie.title}
          </h1>
          <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-zinc-200">
            {movie.voteAverage !== null && (
              <span className="inline-flex items-center gap-1 font-semibold">
                <StarIcon className="h-4 w-4 text-amber-400" />
                {movie.voteAverage.toFixed(1)}
                <span className="font-normal text-zinc-300">/ 10</span>
              </span>
            )}
            {year && <span>{year}</span>}
            {genres.length > 0 && <span>{genres.join(" · ")}</span>}
          </p>
          <p className="mt-4 line-clamp-3 max-w-xl text-base text-zinc-200">
            {movie.overview}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onSelect(movie)}
              className="inline-flex items-center rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              View details
            </button>
            <button
              type="button"
              onClick={() => toggleFavourite(movie)}
              aria-pressed={favourite}
              className="inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-2.5 text-sm font-semibold text-white ring-1 ring-white/40 backdrop-blur transition-colors hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {favourite ? (
                <HeartSolidIcon className="h-4 w-4 text-rose-400" />
              ) : (
                <HeartIcon className="h-4 w-4" />
              )}
              {favourite ? "Saved to favourites" : "Add to favourites"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
