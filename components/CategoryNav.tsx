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
    <nav aria-label="Movie categories" className="border-t border-line dark:border-line-dark">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ul className="scrollbar-hide -mx-1 flex gap-1 overflow-x-auto">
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
                  className={`inline-flex items-center border-b-[3px] px-2.5 py-2.5 text-[15px] whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-claret dark:focus-visible:outline-brass-bright ${
                    isActive
                      ? "border-brass font-semibold text-claret dark:text-brass-bright"
                      : "border-transparent font-medium text-taupe hover:text-ink dark:text-sand dark:hover:text-ivory"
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
