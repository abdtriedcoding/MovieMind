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
      className="flex w-full max-w-md items-end gap-3"
    >
      <div className="relative flex-1 border-b-2 border-ink/25 transition-colors focus-within:border-claret dark:border-ivory/30 dark:focus-within:border-brass">
        <label htmlFor="movie-search" className="sr-only">
          Search movies
        </label>
        <SearchIcon className="pointer-events-none absolute bottom-3 left-0.5 h-4.5 w-4.5 text-taupe dark:text-sand" />
        <input
          id="movie-search"
          name="q"
          type="search"
          defaultValue={initialQuery}
          placeholder="Find a film…"
          autoComplete="off"
          className="h-11 w-full bg-transparent pr-8 pl-7 font-display text-[17px] text-ink italic placeholder:text-taupe focus:outline-none dark:text-ivory dark:placeholder:text-sand/70"
        />
        {searching && (
          <Link
            href="/"
            aria-label="Clear search input"
            className="absolute right-0 bottom-2 inline-flex h-7 w-7 items-center justify-center rounded-full text-taupe transition-colors hover:text-claret focus-visible:outline-2 focus-visible:outline-claret dark:text-sand dark:hover:text-brass-bright dark:focus-visible:outline-brass-bright"
          >
            <XMarkIcon className="h-4 w-4" />
          </Link>
        )}
      </div>
      <button
        type="submit"
        className="h-11 shrink-0 bg-claret px-5 text-sm font-bold text-ivory transition-colors hover:bg-claret-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-claret dark:bg-brass dark:text-velvet dark:hover:bg-brass-bright dark:focus-visible:outline-brass-bright"
      >
        Search
      </button>
    </form>
  );
}
