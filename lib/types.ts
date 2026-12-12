export interface Movie {
  id: number;
  title: string;
  overview: string;
  /** TMDB image path such as "/abc.jpg", or null when unavailable. */
  posterPath: string | null;
  backdropPath: string | null;
  releaseDate: string | null;
  voteAverage: number | null;
  genreIds: number[];
  mediaType: "movie" | "tv" | "person" | string;
}

export type DataSource = "tmdb" | "fallback";
