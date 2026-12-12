import Link from "next/link";
import { FilmMark, GithubIcon, LinkedinIcon, XSocialIcon } from "./Icons";

const socialLinkClass =
  "inline-flex h-9 w-9 items-center justify-center rounded-full text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
            <FilmMark className="h-4.5 w-4.5" />
          </span>
          <span className="text-base font-bold">
            Movie<span className="text-blue-600 dark:text-blue-400">Mind</span>
          </span>
        </Link>

        <p className="text-center text-sm text-zinc-500 sm:ml-4 sm:border-l sm:border-zinc-200 sm:pl-4 dark:text-zinc-400 dark:sm:border-zinc-800">
          © {year} MovieMind · Made by{" "}
          <a
            href="https://twitter.com/Sidddabdullah"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            @Abdullah
          </a>
        </p>

        <p className="text-xs text-zinc-400 sm:mx-auto dark:text-zinc-500">
          Data from TMDB when configured. This product uses the TMDB API but is
          not endorsed or certified by TMDB.
        </p>

        <div className="flex items-center gap-1 sm:ml-auto">
          <a
            href="https://github.com/abdtriedcoding/MovieMind"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="MovieMind on GitHub"
            className={socialLinkClass}
          >
            <GithubIcon className="h-5 w-5" />
          </a>
          <a
            href="https://twitter.com/Sidddabdullah"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Abdullah on X (Twitter)"
            className={socialLinkClass}
          >
            <XSocialIcon className="h-4 w-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/abdullah-siddiqui-b05552262"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Abdullah Siddiqui on LinkedIn"
            className={socialLinkClass}
          >
            <LinkedinIcon className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
