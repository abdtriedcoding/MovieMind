import type { DataSource, Movie } from "./types";
import { getCategory, isValidCategorySlug } from "./categories";
import { getFallbackMovies, searchFallbackMovies } from "./fallback-data";

/**
 * Server-only TMDB access. Keys never reach the browser: the original app
 * used NEXT_PUBLIC_API_KEY in client bundles for the hero and search, so a
 * missing build-time key broke the whole page. Here the key (v3 API key via
 * TMDB_API_KEY, or a v4 read access token via TMDB_ACCESS_TOKEN) is read on
 * the server only, every failure falls back to the built-in catalogue, and
 * the caller labels the data source honestly in the UI and API responses.
 */
const TMDB_BASE = "https://api.themoviedb.org/3";

interface TmdbItem {
  id: number;
  title?: string;
  name?: string;
  original_title?: string;
  original_name?: string;
  overview?: string;
  poster_path?: string | null;
  backdrop_path?: string | null;
  release_date?: string;
  first_air_date?: string;
  vote_average?: number;
  genre_ids?: number[];
  media_type?: string;
}

function normalize(item: TmdbItem): Movie {
  return {
    id: item.id,
    title: item.title || item.name || item.original_title || item.original_name || "Untitled",
    overview: item.overview ?? "",
    posterPath: item.poster_path ?? null,
    backdropPath: item.backdrop_path ?? null,
    releaseDate: item.release_date || item.first_air_date || null,
    voteAverage:
      typeof item.vote_average === "number" && !Number.isNaN(item.vote_average)
        ? item.vote_average
        : null,
    genreIds: Array.isArray(item.genre_ids) ? item.genre_ids : [],
    mediaType: item.media_type ?? "movie",
  };
}

/** Returns null when TMDB is unconfigured, unreachable, or errors. */
async function fetchTmdb(
  path: string,
  params: Record<string, string>,
): Promise<Movie[] | null> {
  // TMDB_API_KEY is the primary name. NEXT_PUBLIC_API_KEY is accepted as a
  // server-side fallback so an existing Vercel project that still carries the
  // original app's variable works on redeploy without dashboard changes;
  // the rebuilt app itself never sends any key to the browser.
  const apiKey = process.env.TMDB_API_KEY || process.env.NEXT_PUBLIC_API_KEY;
  const token = process.env.TMDB_ACCESS_TOKEN;
  if (!apiKey && !token) return null;

  const url = new URL(`${TMDB_BASE}${path}`);
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value);
  }
  if (apiKey) url.searchParams.set("api_key", apiKey);

  try {
    const response = await fetch(url, {
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      signal: AbortSignal.timeout(8000),
      next: { revalidate: 300 },
    });
    if (!response.ok) return null;
    const json = (await response.json()) as { results?: TmdbItem[] };
    if (!Array.isArray(json.results)) return null;
    return json.results
      .filter((item) => typeof item?.id === "number")
      .map(normalize);
  } catch {
    return null;
  }
}

export interface CatalogueResult {
  movies: Movie[];
  source: DataSource;
}

export async function getMoviesByCategory(slug: string): Promise<CatalogueResult> {
  const category = getCategory(slug);
  if (!category) {
    return { movies: getFallbackMovies(slug), source: "fallback" };
  }
  const params: Record<string, string> = { language: "en-US" };
  if (category.genreId !== undefined) {
    params.with_genres = String(category.genreId);
  }
  const movies = await fetchTmdb(category.tmdbPath, params);
  if (movies && movies.length > 0) return { movies, source: "tmdb" };
  return { movies: getFallbackMovies(category.slug), source: "fallback" };
}

export async function searchMovies(query: string): Promise<CatalogueResult> {
  const q = query.trim();
  if (!q) return { movies: [], source: "fallback" };
  const movies = await fetchTmdb("/search/movie", { query: q, language: "en-US" });
  // A well-formed empty TMDB response is a real "no matches" answer.
  if (movies) return { movies, source: "tmdb" };
  return { movies: searchFallbackMovies(q), source: "fallback" };
}

export { isValidCategorySlug };
