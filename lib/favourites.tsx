"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { Movie } from "./types";
import { FavouritesDrawer } from "@/components/FavouritesDrawer";

export const FAVOURITES_STORAGE_KEY = "moviemind:favourites:v1";
/** Key used by the original app; migrated automatically on first load. */
const LEGACY_STORAGE_KEY = "movies";

interface FavouritesContextValue {
  favourites: Movie[];
  isFavourite: (id: number) => boolean;
  toggleFavourite: (movie: Movie) => void;
  removeFavourite: (id: number) => void;
  clearFavourites: () => void;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
}

const FavouritesContext = createContext<FavouritesContextValue | null>(null);

/**
 * Favourites live in localStorage, read through useSyncExternalStore (the
 * React-sanctioned way to read browser storage without hydration mismatches
 * or setState-in-effect). The parsed array is cached so getSnapshot returns
 * a stable reference between mutations.
 */
const EMPTY: Movie[] = [];
let cachedRaw: string | null = null;
let cachedMovies: Movie[] = EMPTY;
let migrationChecked = false;
const listeners = new Set<() => void>();

function emitChange() {
  listeners.forEach((listener) => listener());
}

function subscribeToFavourites(callback: () => void): () => void {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

function isStoredMovie(value: unknown): value is Movie {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  return typeof v.id === "number" && typeof v.title === "string";
}

function parseStoredMovies(raw: string | null): Movie[] {
  if (!raw) return EMPTY;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return EMPTY;
    return parsed.filter(isStoredMovie);
  } catch {
    return EMPTY;
  }
}

/** Normalises a legacy favourite (raw TMDB shape) into the current Movie shape. */
function migrateLegacyMovie(raw: unknown): Movie | null {
  if (typeof raw !== "object" || raw === null) return null;
  const v = raw as Record<string, unknown>;
  if (typeof v.id !== "number") return null;
  const title =
    (typeof v.title === "string" && v.title) ||
    (typeof v.name === "string" && v.name) ||
    (typeof v.original_title === "string" && v.original_title) ||
    "Untitled";
  return {
    id: v.id,
    title,
    overview: typeof v.overview === "string" ? v.overview : "",
    posterPath: typeof v.poster_path === "string" ? v.poster_path : null,
    backdropPath: typeof v.backdrop_path === "string" ? v.backdrop_path : null,
    releaseDate:
      (typeof v.release_date === "string" && v.release_date) ||
      (typeof v.first_air_date === "string" && v.first_air_date) ||
      null,
    voteAverage: typeof v.vote_average === "number" ? v.vote_average : null,
    genreIds: Array.isArray(v.genre_ids)
      ? v.genre_ids.filter((n): n is number => typeof n === "number")
      : [],
    mediaType: typeof v.media_type === "string" ? v.media_type : "movie",
  };
}

function readRawFavourites(): string | null {
  try {
    const current = localStorage.getItem(FAVOURITES_STORAGE_KEY);
    if (current !== null) return current;
    if (!migrationChecked) {
      migrationChecked = true;
      const legacyRaw = localStorage.getItem(LEGACY_STORAGE_KEY);
      if (legacyRaw) {
        try {
          const parsed: unknown = JSON.parse(legacyRaw);
          if (Array.isArray(parsed)) {
            const migrated = parsed
              .map(migrateLegacyMovie)
              .filter((m): m is Movie => m !== null);
            if (migrated.length > 0) {
              const serialized = JSON.stringify(migrated);
              localStorage.setItem(FAVOURITES_STORAGE_KEY, serialized);
              return serialized;
            }
          }
        } catch {
          // Corrupt legacy data: start clean rather than crash the page.
        }
      }
    }
    return null;
  } catch {
    return null;
  }
}

function getFavouritesSnapshot(): Movie[] {
  const raw = readRawFavourites();
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedMovies = parseStoredMovies(raw);
  }
  return cachedMovies;
}

function getServerFavouritesSnapshot(): Movie[] {
  return EMPTY;
}

function writeFavourites(movies: Movie[]) {
  cachedRaw = JSON.stringify(movies);
  cachedMovies = movies;
  try {
    localStorage.setItem(FAVOURITES_STORAGE_KEY, cachedRaw);
  } catch {
    // Storage full/unavailable: favourites still work for this session.
  }
  emitChange();
}

export function FavouritesProvider({ children }: { children: ReactNode }) {
  const favourites = useSyncExternalStore(
    subscribeToFavourites,
    getFavouritesSnapshot,
    getServerFavouritesSnapshot,
  );
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const announce = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2500);
  }, []);

  const toggleFavourite = useCallback(
    (movie: Movie) => {
      const exists = getFavouritesSnapshot().some((m) => m.id === movie.id);
      announce(
        exists
          ? `Removed "${movie.title}" from your favourites`
          : `Added "${movie.title}" to your favourites`,
      );
      writeFavourites(
        exists
          ? getFavouritesSnapshot().filter((m) => m.id !== movie.id)
          : [...getFavouritesSnapshot(), movie],
      );
    },
    [announce],
  );

  const removeFavourite = useCallback((id: number) => {
    writeFavourites(getFavouritesSnapshot().filter((m) => m.id !== id));
  }, []);

  const clearFavourites = useCallback(() => {
    writeFavourites([]);
    announce("Cleared all favourites");
  }, [announce]);

  const value = useMemo<FavouritesContextValue>(
    () => ({
      favourites,
      isFavourite: (id: number) => favourites.some((m) => m.id === id),
      toggleFavourite,
      removeFavourite,
      clearFavourites,
      drawerOpen,
      setDrawerOpen,
    }),
    [favourites, toggleFavourite, removeFavourite, clearFavourites, drawerOpen],
  );

  return (
    <FavouritesContext.Provider value={value}>
      {children}
      <FavouritesDrawer />
      {toast && (
        <div
          role="status"
          className="fixed bottom-4 left-1/2 z-[70] -translate-x-1/2 border-l-4 border-brass bg-ink px-4 py-2.5 text-sm font-semibold text-ivory shadow-lg dark:bg-brass dark:text-velvet"
        >
          {toast}
        </div>
      )}
    </FavouritesContext.Provider>
  );
}

export function useFavourites(): FavouritesContextValue {
  const ctx = useContext(FavouritesContext);
  if (!ctx) throw new Error("useFavourites must be used within FavouritesProvider");
  return ctx;
}
