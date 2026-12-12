"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useFavourites } from "@/lib/favourites";
import { ThemeToggle } from "./ThemeToggle";
import { CategoryNav } from "./CategoryNav";
import { FilmMark, GithubIcon, HeartIcon } from "./Icons";

const REPO_URL = "https://github.com/abdtriedcoding/MovieMind";

const iconButtonClass =
  "inline-flex h-10 w-10 items-center justify-center rounded-full text-taupe transition-colors hover:text-claret focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-claret dark:text-sand dark:hover:text-brass-bright dark:focus-visible:outline-brass-bright";

export function Header() {
  const { favourites, setDrawerOpen } = useFavourites();
  const count = favourites.length;

  return (
    <header className="sticky top-0 z-40 border-b-[3px] border-double border-claret/60 bg-paper/95 backdrop-blur dark:border-brass/50 dark:bg-velvet/95">
      <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-claret dark:focus-visible:outline-brass-bright"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center bg-claret text-ivory dark:bg-brass dark:text-velvet">
            <FilmMark className="h-5 w-5" />
          </span>
          <span className="font-display text-[22px] font-bold tracking-tight">
            MovieMind<span aria-hidden="true" className="text-brass">.</span>
          </span>
        </Link>

        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label={`Open your favourites (${count} saved)`}
            className="relative inline-flex h-10 items-center gap-1.5 px-2.5 text-sm font-semibold text-ink transition-colors hover:text-claret focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-claret dark:text-ivory dark:hover:text-brass-bright dark:focus-visible:outline-brass-bright"
          >
            <HeartIcon className="h-5 w-5" />
            <span className="hidden sm:inline">Favourites</span>
            {count > 0 && (
              <span
                aria-hidden="true"
                className="ml-0.5 inline-flex min-w-5 items-center justify-center rounded-full bg-claret px-1 text-xs font-bold text-ivory dark:bg-brass dark:text-velvet"
              >
                {count}
              </span>
            )}
          </button>
          <ThemeToggle />
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="MovieMind source code on GitHub"
            className={iconButtonClass}
          >
            <GithubIcon className="h-5 w-5" />
          </a>
        </div>
      </div>
      <Suspense fallback={null}>
        <CategoryNav />
      </Suspense>
    </header>
  );
}
