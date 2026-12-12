/**
 * Browse categories. Slugs are the public, stable URLs (`/?category=action`).
 * The original app used `/?results=<key>` with keys such as `action_movies`
 * and the misspelled `Sky_Fi`; LEGACY_CATEGORY_PARAMS maps every one of
 * those old values to a modern slug so old links keep working.
 */
export interface Category {
  slug: string;
  title: string;
  /** TMDB v3 path (without the api_key / access token). */
  tmdbPath: string;
  genreId?: number;
}

export const CATEGORIES: Category[] = [
  { slug: "trending", title: "Trending", tmdbPath: "/trending/all/week" },
  { slug: "top-rated", title: "Top Rated", tmdbPath: "/movie/top_rated" },
  { slug: "action", title: "Action", tmdbPath: "/discover/movie", genreId: 28 },
  { slug: "comedy", title: "Comedy", tmdbPath: "/discover/movie", genreId: 35 },
  { slug: "horror", title: "Horror", tmdbPath: "/discover/movie", genreId: 27 },
  { slug: "romance", title: "Romance", tmdbPath: "/discover/movie", genreId: 10749 },
  { slug: "mystery", title: "Mystery", tmdbPath: "/discover/movie", genreId: 9648 },
  { slug: "sci-fi", title: "Sci-Fi", tmdbPath: "/discover/movie", genreId: 878 },
  { slug: "western", title: "Western", tmdbPath: "/discover/movie", genreId: 37 },
  { slug: "animation", title: "Animation", tmdbPath: "/discover/movie", genreId: 16 },
  { slug: "tv-movie", title: "TV Movie", tmdbPath: "/discover/movie", genreId: 10770 },
];

export const DEFAULT_CATEGORY_SLUG = "trending";

/** Every legacy `?results=` value used by the original app, plus its slug form. */
export const LEGACY_CATEGORY_PARAMS: Record<string, string> = {
  trending: "trending",
  top_rated: "top-rated",
  action_movies: "action",
  comedy: "comedy",
  horror_movies: "horror",
  romance: "romance",
  mystery_movies: "mystery",
  Sky_Fi: "sci-fi",
  sky_fi: "sci-fi",
  western_movies: "western",
  animation_movies: "animation",
  tv_movies: "tv-movie",
};

export function getCategory(slug: string | null | undefined): Category | undefined {
  if (!slug) return undefined;
  return CATEGORIES.find((c) => c.slug === slug);
}

export function isValidCategorySlug(slug: string | null | undefined): boolean {
  return getCategory(slug) !== undefined;
}

/** Returns the modern slug for a legacy `results` value, or null if unknown. */
export function legacyCategorySlug(raw: string): string | null {
  if (Object.prototype.hasOwnProperty.call(LEGACY_CATEGORY_PARAMS, raw)) {
    return LEGACY_CATEGORY_PARAMS[raw];
  }
  const asSlug = getCategory(raw);
  return asSlug ? asSlug.slug : null;
}

/** TMDB genre id -> display name (subset used by this app). */
export const GENRE_NAMES: Record<number, string> = {
  28: "Action",
  12: "Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  10751: "Family",
  14: "Fantasy",
  36: "History",
  27: "Horror",
  10402: "Music",
  9648: "Mystery",
  10749: "Romance",
  878: "Sci-Fi",
  53: "Thriller",
  37: "Western",
  10770: "TV Movie",
  10765: "Sci-Fi & Fantasy",
};

export function genreNames(genreIds: number[], limit = 3): string[] {
  return genreIds
    .map((id) => GENRE_NAMES[id])
    .filter((name): name is string => Boolean(name))
    .slice(0, limit);
}
