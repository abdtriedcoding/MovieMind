import { NextResponse } from "next/server";
import {
  CATEGORIES,
  DEFAULT_CATEGORY_SLUG,
  getCategory,
} from "@/lib/categories";
import { getMoviesByCategory } from "@/lib/tmdb";

/**
 * GET /api/movies?category=<slug>
 * 200 { category, title, source, count, results }
 * 400 { error, validCategories } for an unknown category.
 * `source` is "tmdb" for live data or "fallback" for the built-in catalogue.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("category") ?? DEFAULT_CATEGORY_SLUG;
  const category = getCategory(slug);
  if (!category) {
    return NextResponse.json(
      {
        error: `Unknown category "${slug}"`,
        validCategories: CATEGORIES.map((c) => c.slug),
      },
      { status: 400 },
    );
  }
  const { movies, source } = await getMoviesByCategory(category.slug);
  return NextResponse.json({
    category: category.slug,
    title: category.title,
    source,
    count: movies.length,
    results: movies,
  });
}
