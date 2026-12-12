import Link from "next/link";
import { SearchIcon, XMarkIcon } from "./Icons";

interface SearchBarProps {
  initialQuery?: string;
}

/**
 * Plain GET form: search is a shareable `/?q=...` URL rendered on the server,
 * so it works with JavaScript disabled and survives refresh/back navigation.
 * (The original searched client-side with an unencoded query string.)
 */
export function SearchBar({ initialQuery = "" }: SearchBarProps) {
  const searching = initialQuery.trim().length > 0;
  return (
    <form
      role="search"
      action="/"
      method="get"
      className="flex w-full max-w-md items-center gap-2"
    >
      <label htmlFor="movie-search" className="sr-only">
        Search movies
      </label>
      <div className="relative flex-1">
        <SearchIcon className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400" />
        <input
          id="movie-search"
          name="q"
          type="search"
          defaultValue={initialQuery}
          placeholder="Search movies, e.g. Dune"
          autoComplete="off"
          className="h-11 w-full rounded-full border border-zinc-300 bg-white pr-9 pl-9 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/25 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-blue-400"
        />
        {searching && (
          <Link
            href="/"
            aria-label="Clear search input"
            className="absolute top-1/2 right-2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 focus-visible:outline-2 focus-visible:outline-blue-600 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
          >
            <XMarkIcon className="h-4 w-4" />
          </Link>
        )}
      </div>
      <button
        type="submit"
        className="h-11 shrink-0 rounded-full bg-blue-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
      >
        Search
      </button>
    </form>
  );
}
