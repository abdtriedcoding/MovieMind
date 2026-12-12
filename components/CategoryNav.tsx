"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { CATEGORIES } from "@/lib/categories";

export function CategoryNav() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category");
  const isSearching = Boolean(searchParams.get("q")?.trim());

  return (
    <nav aria-label="Movie categories" className="border-t border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ul className="scrollbar-hide -mx-1 flex gap-1 overflow-x-auto py-3">
          {CATEGORIES.map((category) => {
            const isActive =
              !isSearching &&
              pathname === "/" &&
              (activeCategory ?? "trending") === category.slug;
            return (
              <li key={category.slug} className="shrink-0">
                <Link
                  href={`/?category=${category.slug}`}
                  aria-current={isActive ? "page" : undefined}
                  className={`inline-flex items-center rounded-full px-3.5 py-1.5 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                    isActive
                      ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
                      : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white"
                  }`}
                >
                  {category.title}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
