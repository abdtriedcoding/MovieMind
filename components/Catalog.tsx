"use client";

import Link from "next/link";
import { useState } from "react";
import type { DataSource, Movie } from "@/lib/types";
import { Hero } from "./Hero";
import { MovieCard } from "./MovieCard";
import { MovieDetailDialog } from "./MovieDetailDialog";
import { SearchBar } from "./SearchBar";
import { SearchIcon } from "./Icons";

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

      <section aria-labelledby="catalogue-heading" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 id="catalogue-heading" className="text-2xl font-bold tracking-tight">
              {heading}
            </h2>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              {movies.length === 0
                ? "No titles to show"
                : `${movies.length} ${movies.length === 1 ? "title" : "titles"}`}
              {categorySlug && !isSearching
                ? source === "tmdb"
                  ? " · updated from TMDB regularly"
                  : " · built-in catalogue"
                : null}
            </p>
          </div>
          <SearchBar initialQuery={query} />
        </div>

        {source === "fallback" && (
          <p
            data-testid="data-source-note"
            role="note"
            className="mt-5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200"
          >
            Live TMDB data is unavailable right now (no API key configured, or
            the API could not be reached), so you are browsing MovieMind&apos;s
            built-in catalogue. Set <code className="font-semibold">TMDB_API_KEY</code> in{" "}
            <code className="font-semibold">.env.local</code> to switch to live data — see the
            README.
          </p>
        )}

        {movies.length === 0 ? (
          <div className="mt-10 flex flex-col items-center gap-3 rounded-2xl border border-dashed border-zinc-300 px-6 py-16 text-center dark:border-zinc-700">
            <SearchIcon className="h-10 w-10 text-zinc-300 dark:text-zinc-600" />
            <p className="text-lg font-semibold">No movies found</p>
            <p className="max-w-md text-sm text-zinc-500 dark:text-zinc-400">
              {isSearching
                ? `Nothing matched "${query.trim()}". Check the spelling, or try a shorter title — for example "Dune" or "Odyssey".`
                : "This category has no titles right now. Try another category above."}
            </p>
            {isSearching ? (
              <Link
                href="/"
                className="mt-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                Clear search
              </Link>
            ) : (
              <Link
                href="/?category=trending"
                className="mt-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                Browse trending
              </Link>
            )}
          </div>
        ) : (
          <ul className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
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
