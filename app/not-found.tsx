import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-3 px-4 py-24 text-center">
      <p className="text-6xl font-extrabold text-blue-600 dark:text-blue-400">404</p>
      <h1 className="text-2xl font-bold">This page is not in the catalogue</h1>
      <p className="text-zinc-500 dark:text-zinc-400">
        The page you asked for does not exist — but plenty of films do.
      </p>
      <Link
        href="/"
        className="mt-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
      >
        Back to trending
      </Link>
    </div>
  );
}
