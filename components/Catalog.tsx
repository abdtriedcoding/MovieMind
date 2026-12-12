"use client";

import Link from "next/link";
import { useState } from "react";
import type { DataSource, Movie } from "@/lib/types";
import { Hero } from "./Hero";
import { MovieCard } from "./MovieCard";
import { MovieDetailDialog } from "./MovieDetailDialog";
import { SearchBar } from "./SearchBar";

interface CatalogProps {
  movies: Movie[];
  source: DataSource;
  /** e.g. "Trending" for a category, or null while searching. */
  categoryTitle: string | null;
  categorySlug: string | null;
  query: string;
}

export function Catalog({ movies, source, categoryTitle, categorySlug, query }: CatalogProps) {
  const [selected, setSelected] = useState<Movie | null>(null);
  const featured = movies.find((m) => m.backdropPath) ?? movies[0] ?? null;
  const isSearching = query.trim().length > 0;
  const heading = isSearching
    ? `Results for "${query.trim()}"`
    : (categoryTitle ?? "Movies");

  return (
    <>
      {!isSearching && featured && <Hero movie={featured} onSelect={setSelected} />}

      <section aria-labelledby="catalogue-heading" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
          <div>
            <h2 id="catalogue-heading" className="font-display text-4xl font-semibold tracking-tight">
              {heading}
            </h2>
            <p className="mt-2 flex flex-wrap items-baseline gap-x-3 text-[15px] text-taupe dark:text-sand">
              <span>
                {movies.length === 0
                  ? "No titles to show"
                  : `${movies.length} ${movies.length === 1 ? "title" : "titles"}`}
              </span>
              {categorySlug && !isSearching && (
                <span className="font-display text-claret italic dark:text-brass-bright">
                  {source === "tmdb" ? "Live from TMDB" : "From the built-in catalogue"}
                </span>
              )}
            </p>
          </div>
          <SearchBar initialQuery={query} />
        </div>

        {source === "fallback" && (
          <p
            data-testid="data-source-note"
            role="note"
            className="mt-6 border-l-4 border-brass bg-linen px-4 py-3 text-sm leading-relaxed text-ink dark:bg-curtain/40 dark:text-ivory"
          >
            Live TMDB data is unavailable right now (no API key configured, or
            the API could not be reached), so you are browsing MovieMind&apos;s
            built-in catalogue. Set <code className="font-semibold">TMDB_API_KEY</code> in{" "}
            <code className="font-semibold">.env.local</code> to switch to live data — see the
            README.
          </p>
        )}

        {movies.length === 0 ? (
          <div className="mt-10 flex flex-col items-center gap-3 border border-dashed border-taupe/50 px-6 py-16 text-center dark:border-sand/40">
            <p className="font-display text-2xl font-semibold">No movies found</p>
            <p className="max-w-md text-[15px] leading-relaxed text-taupe dark:text-sand">
              {isSearching
                ? `Nothing matched "${query.trim()}". Check the spelling, or try a shorter title — for example "Dune" or "Odyssey".`
                : "This category has no titles right now. Try another category above."}
            </p>
            {isSearching ? (
              <Link
                href="/"
                className="mt-2 bg-claret px-5 py-2.5 text-sm font-bold text-ivory transition-colors hover:bg-claret-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-claret dark:bg-brass dark:text-velvet dark:hover:bg-brass-bright dark:focus-visible:outline-brass-bright"
              >
                Clear search
              </Link>
            ) : (
              <Link
                href="/?category=trending"
                className="mt-2 bg-claret px-5 py-2.5 text-sm font-bold text-ivory transition-colors hover:bg-claret-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-claret dark:bg-brass dark:text-velvet dark:hover:bg-brass-bright dark:focus-visible:outline-brass-bright"
              >
                Browse trending
              </Link>
            )}
          </div>
        ) : (
          <ul className="mt-9 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
            {movies.map((movie) => (
              <li key={`${movie.mediaType}-${movie.id}`}>
                <MovieCard movie={movie} onSelect={setSelected} />
              </li>
            ))}
          </ul>
        )}
      </section>

      <MovieDetailDialog movie={selected} onClose={() => setSelected(null)} />
    </>
  );
}
