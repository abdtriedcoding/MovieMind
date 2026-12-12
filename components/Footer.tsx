import Link from "next/link";
import { FilmMark, GithubIcon, LinkedinIcon, XSocialIcon } from "./Icons";

const socialLinkClass =
  "inline-flex h-9 w-9 items-center justify-center rounded-full text-taupe transition-colors hover:text-claret focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-claret dark:text-sand dark:hover:text-brass-bright dark:focus-visible:outline-brass-bright";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t-[3px] border-double border-claret/60 dark:border-brass/50">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-9 sm:flex-row sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-claret dark:focus-visible:outline-brass-bright"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center bg-claret text-ivory dark:bg-brass dark:text-velvet">
            <FilmMark className="h-4.5 w-4.5" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight">
            MovieMind<span aria-hidden="true" className="text-brass">.</span>
          </span>
        </Link>

        <p className="text-center text-sm text-taupe dark:text-sand">
          © {year} MovieMind · Made by{" "}
          <a
            href="https://twitter.com/Sidddabdullah"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-ink hover:text-claret hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-claret dark:text-ivory dark:hover:text-brass-bright dark:focus-visible:outline-brass-bright"
          >
            @Abdullah
          </a>
        </p>

        <p className="text-xs text-taupe/90 sm:mx-auto dark:text-sand/80">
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
