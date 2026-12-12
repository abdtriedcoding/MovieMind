import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-3 px-4 py-24 text-center">
      <p className="font-display text-7xl font-semibold text-claret dark:text-brass">404</p>
      <h1 className="font-display text-3xl font-semibold">This page is not in the catalogue</h1>
      <p className="leading-relaxed text-taupe dark:text-sand">
        The page you asked for does not exist — but plenty of films do.
      </p>
      <Link
        href="/"
        className="mt-2 bg-claret px-5 py-2.5 text-sm font-bold text-ivory transition-colors hover:bg-claret-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-claret dark:bg-brass dark:text-velvet dark:hover:bg-brass-bright dark:focus-visible:outline-brass-bright"
      >
        Back to trending
      </Link>
    </div>
  );
}
