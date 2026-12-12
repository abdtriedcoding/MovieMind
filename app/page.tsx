import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Catalog } from "@/components/Catalog";
import {
  DEFAULT_CATEGORY_SLUG,
  getCategory,
  legacyCategorySlug,
} from "@/lib/categories";
import { getMoviesByCategory, searchMovies } from "@/lib/tmdb";

interface PageProps {
  searchParams: Promise<{ category?: string; results?: string; q?: string }>;
}

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const { category, q } = await searchParams;
  const query = q?.trim();
  if (query) {
    return {
      title: { absolute: `Search: ${query} | MovieMind` },
      description: `MovieMind search results for "${query}".`,
    };
  }
  const resolved = getCategory(category) ?? getCategory(DEFAULT_CATEGORY_SLUG);
  return {
    title: { absolute: resolved ? `${resolved.title} movies | MovieMind` : "Movies | MovieMind" },
    description: resolved
      ? `Browse ${resolved.title.toLowerCase()} movies and add your favourites on MovieMind.`
      : undefined,
  };
}

export default async function HomePage({ searchParams }: PageProps) {
  const params = await searchParams;

  // Backward compatibility: the original app linked to `/?results=<key>`
  // (including the misspelled `Sky_Fi`). Redirect every legacy value to its
  // modern `/?category=<slug>` equivalent.
  if (params.results !== undefined) {
    const slug = legacyCategorySlug(params.results) ?? DEFAULT_CATEGORY_SLUG;
    redirect(`/?category=${slug}`);
  }

  const query = params.q?.trim() ?? "";

  if (query) {
    const { movies, source } = await searchMovies(query);
    return (
      <Catalog
        movies={movies}
        source={source}
        categoryTitle={null}
        categorySlug={null}
        query={query}
      />
    );
  }

  const requested = params.category ?? DEFAULT_CATEGORY_SLUG;
  const category = getCategory(requested);
  if (!category) {
    redirect(`/?category=${DEFAULT_CATEGORY_SLUG}`);
  }

  const { movies, source } = await getMoviesByCategory(category.slug);
  return (
    <Catalog
      movies={movies}
      source={source}
      categoryTitle={category.title}
      categorySlug={category.slug}
      query=""
    />
  );
}
