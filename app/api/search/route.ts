import { NextResponse } from "next/server";
import { searchMovies } from "@/lib/tmdb";

/**
 * GET /api/search?q=<query>
 * 200 { query, source, count, results }
 * 400 { error } when `q` is missing or blank.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.trim() ?? "";
  if (!query) {
    return NextResponse.json(
      { error: 'Missing search query: pass ?q=<text>, e.g. /api/search?q=dune' },
      { status: 400 },
    );
  }
  const { movies, source } = await searchMovies(query);
  return NextResponse.json({
    query,
    source,
    count: movies.length,
    results: movies,
  });
}
