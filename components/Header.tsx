"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useFavourites } from "@/lib/favourites";
import { ThemeToggle } from "./ThemeToggle";
import { CategoryNav } from "./CategoryNav";
import { FilmMark, GithubIcon, HeartIcon } from "./Icons";

const REPO_URL = "https://github.com/abdtriedcoding/MovieMind";

export function Header() {
  const { favourites, setDrawerOpen } = useFavourites();
  const count = favourites.length;

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/90 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/90">
      <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white">
            <FilmMark className="h-5 w-5" />
          </span>
          <span className="text-lg font-bold tracking-tight">
            Movie<span className="text-blue-600 dark:text-blue-400">Mind</span>
          </span>
        </Link>

        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label={`Open your favourites (${count} saved)`}
            className="relative inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            <HeartIcon className="h-5 w-5" />
            <span className="hidden sm:inline">Favourites</span>
            {count > 0 && (
              <span
                aria-hidden="true"
                className="ml-0.5 inline-flex min-w-5 items-center justify-center rounded-full bg-rose-600 px-1 text-xs font-semibold text-white"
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
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white"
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
