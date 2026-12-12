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
    <section
      aria-label={`Featured: ${movie.title}`}
      className="relative isolate overflow-hidden bg-[linear-gradient(108deg,#240811_0%,#521222_52%,#33101b_100%)] text-ivory"
    >
      <div className="absolute inset-0 -z-10">
        <Image
          src={backdropUrl(movie)}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-70 sm:opacity-90"
          unoptimized={!movie.backdropPath && !movie.posterPath}
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#240811_0%,rgba(36,8,17,0.85)_36%,rgba(82,18,34,0.28)_62%,rgba(36,8,17,0.42)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(to_top,rgba(36,8,17,0.85),transparent)]" />
      </div>

      {/* Inset poster frame */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-3 border border-brass/45 sm:inset-4" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-[18px] hidden border border-brass/20 sm:block" />

      <div className="relative mx-auto flex min-h-[30rem] max-w-7xl flex-col justify-end px-7 py-16 sm:px-12 sm:py-20 lg:px-14">
        <div className="max-w-2xl">
          <p className="mb-5 inline-flex items-center gap-2.5 border border-brass/70 px-3 py-1 text-[13px] font-semibold text-brass-bright">
            Now showing
            <span aria-hidden="true" className="h-3.5 border-l border-dashed border-brass/60" />
            {movie.mediaType === "tv" ? "Series" : "Film"}
          </p>
          <h1 className="font-display text-5xl leading-[0.98] font-semibold tracking-tight text-balance sm:text-7xl">
            {movie.title}
          </h1>
          <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[15px] text-ivory/85">
            {movie.voteAverage !== null && (
              <span className="inline-flex items-center gap-1.5 font-semibold text-brass-bright">
                <StarIcon className="h-4 w-4" />
                {movie.voteAverage.toFixed(1)}
                <span className="font-normal text-ivory/70">out of 10</span>
              </span>
            )}
            {year && <span>{year}</span>}
            {genres.length > 0 && (
              <span className="font-display text-[17px] text-ivory/90 italic">{genres.join(", ")}</span>
            )}
          </p>
          <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-ivory/80 line-clamp-4 sm:line-clamp-3">
            {movie.overview}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onSelect(movie)}
              className="inline-flex items-center bg-brass px-6 py-3 text-[15px] font-bold text-velvet transition-colors hover:bg-brass-bright focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brass-bright"
            >
              View details
            </button>
            <button
              type="button"
              onClick={() => toggleFavourite(movie)}
              aria-pressed={favourite}
              className="inline-flex items-center gap-2 border border-ivory/50 px-6 py-3 text-[15px] font-semibold text-ivory transition-colors hover:border-brass hover:text-brass-bright focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brass-bright"
            >
              {favourite ? (
                <HeartSolidIcon className="h-4 w-4 text-brass-bright" />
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
