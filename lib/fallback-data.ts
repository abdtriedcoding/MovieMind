import type { Movie } from "./types";
import { getCategory } from "./categories";

/**
 * Built-in catalogue used when TMDB is unreachable or no API key is set, so
 * MovieMind always renders real film data instead of a blank page (the
 * original app rendered an empty grid and a broken `/undefined` hero image
 * in exactly that situation). Entries are real films/shows with their TMDB
 * poster/backdrop paths and the genre ids TMDB reports for them; capture
 * verified against the live site's own SSR payload on 2026-12-12.
 * The UI labels this source honestly ("Built-in catalogue").
 */
export const FALLBACK_MOVIES: Movie[] = [
  {
    id: 1003596,
    title: "Avengers: Doomsday",
    overview:
      "Beloved heroes from three distinct universes are set on a deadly collision course and face an existential threat unlike anything they've ever encountered.",
    posterPath: "/jzPwsojjFStf5lR5Nm07w2hH56G.jpg",
    backdropPath: "/vEfc6KRianTgAw66NXxNtHX0zap.jpg",
    releaseDate: "2026-12-15",
    voteAverage: 7.2,
    genreIds: [878, 28, 12],
    mediaType: "movie",
  },
  {
    id: 1515392,
    title: "Bad Day",
    overview:
      "On one of the worst and wildest days of her life, single mom Joy fights to keep one little promise to her daughter.",
    posterPath: "/3fyvYNmYKlMBscYnmlMJ5BaXyAQ.jpg",
    backdropPath: "/a1Vxv9ExM4LyyQukguWqlQrx8xe.jpg",
    releaseDate: "2026-12-11",
    voteAverage: 6.5,
    genreIds: [35],
    mediaType: "movie",
  },
  {
    id: 1170608,
    title: "Dune: Part Three",
    overview:
      "Nearly two decades after he seized control of the Imperium, Paul Atreides is now a ruthless Emperor, and must face the consequences of his reign as old allies return, terrifying new threats emerge, and betrayal lurks in every shadow.",
    posterPath: "/4JUv2TCQ8nOE5joqLvmBc4KTv9.jpg",
    backdropPath: "/Ab0xvjvnZIbqKUItfX08jf1qH17.jpg",
    releaseDate: "2026-12-15",
    voteAverage: 5.1,
    genreIds: [878, 12],
    mediaType: "movie",
  },
  {
    id: 1400940,
    title: "Clayface",
    overview:
      "Matt Hagen's meteoric rise from Gotham street kid to Hollywood leading man is tragically cut short when a local crime boss's actions leave him horribly disfigured.",
    posterPath: "/9l1NuFjel2j89hiuiJbsxfblqjy.jpg",
    backdropPath: "/egKlexikp6Gty2xgd7TacPnS3oF.jpg",
    releaseDate: "2026-10-19",
    voteAverage: 7.7,
    genreIds: [27, 53, 878],
    mediaType: "movie",
  },
  {
    id: 1625106,
    title: "Permafrost",
    overview:
      "When a deadly virus falls into the wrong hands, two hopelessly mismatched cops must partner up to stop an attack during Stockholm's Nobel Prize ceremony.",
    posterPath: "/c71BpBKqHB8eu3aUG2R48SSGYQq.jpg",
    backdropPath: "/bVH15dCOu7C0Z6nOWWyUVBIkB6e.jpg",
    releaseDate: "2026-10-16",
    voteAverage: 6.7,
    genreIds: [28, 35],
    mediaType: "movie",
  },
  {
    id: 969681,
    title: "Spider-Man: Brand New Day",
    overview:
      "Fighting crime full-time as Spider-Man in a world that doesn't remember him — and the pressure of seeing his old friends move on without him — sparks a change in Peter Parker he may not have the power to control.",
    posterPath: "/bjiS5ipwxb9JFy3XRRN4OAilSeX.jpg",
    backdropPath: "/subj7knTn4DeS6KS7qI66EQKe9i.jpg",
    releaseDate: "2026-07-29",
    voteAverage: 8.4,
    genreIds: [878, 28, 12],
    mediaType: "movie",
  },
  {
    id: 1368337,
    title: "The Odyssey",
    overview:
      "Odysseus, the legendary King of Ithaca, embarks on a long and perilous journey home following the Trojan War. Throughout his voyage, he is forced to confront the whims of gods, mythological monsters, and trials that stretch both his cunning and his humanity to the breaking point.",
    posterPath: "/5rhTDKUhPYvpdQIijFIs5VoWsON.jpg",
    backdropPath: "/CB00q3rBf09v8OC0FVNPlBtwmN.jpg",
    releaseDate: "2026-07-15",
    voteAverage: 8.0,
    genreIds: [12, 28, 14],
    mediaType: "movie",
  },
  {
    id: 1137888,
    title: "The Man with the Bag",
    overview:
      "When Santa's iconic red bag is stolen by a rogue elf with a grudge, Christmas is suddenly at risk. With his biggest night of the year fast-approaching, Santa recruits a thief from his 'Naughty List' who quickly assembles a crew of criminally skilled misfits.",
    posterPath: "/s5nq2q5tB9N0nUYsZE9LR1BuQw6.jpg",
    backdropPath: "/7SGz2lSS2JC2vIsoyfjX9ubYntD.jpg",
    releaseDate: "2026-12-02",
    voteAverage: 6.5,
    genreIds: [10751, 35, 28, 14],
    mediaType: "movie",
  },
  {
    id: 1379537,
    title: "The Gallerist",
    overview:
      "Desperate to save her career, an opportunistic gallerist passes off a corpse as art at Art Basel Miami, drawing the attention of influencers and police.",
    posterPath: "/i6UlG5u8BTsbsSnjFvcoqy68gDH.jpg",
    backdropPath: "/wGhCtIvzi9GSV6v2WymX7GQfxuT.jpg",
    releaseDate: "2026-12-04",
    voteAverage: 6.2,
    genreIds: [35, 18],
    mediaType: "movie",
  },
  {
    id: 858035,
    title: "Klara and the Sun",
    overview:
      "Klara, an Artificial Friend who wants nothing more than to find the perfect home, meets Josie, each immediately senses a kindred spirit in the other. Josie's innocent wonder and unwavering loyalty begin to heal the family and bring light to Josie's complicated world.",
    posterPath: "/xqovj2p6HRsgHxN81qYAYF4StgM.jpg",
    backdropPath: "/wxggaclXGNdO0U8u8zd8Vn0A5lV.jpg",
    releaseDate: "2026-10-21",
    voteAverage: 6.0,
    genreIds: [878, 18],
    mediaType: "movie",
  },
  {
    id: 1300968,
    title: "The Hunger Games: Sunrise on the Reaping",
    overview:
      "Return to the world of Panem 24 years before Katniss Everdeen volunteers in her sister's place, commencing on the morning of the reaping of the 50th Hunger Games.",
    posterPath: "/5ffVOGY3x3Sn3jovzvycJeizpks.jpg",
    backdropPath: "/aqFZcr2dxSZ2UwWSo1WC6C0rwDf.jpg",
    releaseDate: "2026-11-18",
    voteAverage: 7.6,
    genreIds: [878, 28, 12],
    mediaType: "movie",
  },
  {
    id: 791523,
    title: "Wildwood",
    overview:
      "Prue and her classmate Curtis are drawn into a magical forest filled with enchanted creatures, loyal allies, and formidable adversaries as they embark on a desperate quest to rescue Prue's abducted baby brother from a mysterious woman named Alexandra.",
    posterPath: "/snFM00mpNAfUzUtkdEW0uDEvXA0.jpg",
    backdropPath: "/sl5NJ1vtyhP9Vr88bB4blULsJYp.jpg",
    releaseDate: "2026-10-22",
    voteAverage: 8.3,
    genreIds: [16, 12, 14],
    mediaType: "movie",
  },
  {
    id: 259909,
    title: "Dexter: Resurrection",
    overview:
      "Set 10 weeks after Dexter: New Blood, Dexter Morgan chases a missing Harrison to New York City, where Captain Angel Batista is hot on their trail from way down in Miami.",
    posterPath: "/o2Oyi3boT100bY5kCP4MBiTeetO.jpg",
    backdropPath: "/vcpj6rRDS93ImHCLPY8bwBuFGjR.jpg",
    releaseDate: "2025-07-13",
    voteAverage: 8.5,
    genreIds: [80, 18, 9648],
    mediaType: "tv",
  },
  {
    id: 153312,
    title: "Tulsa King",
    overview:
      "New York mafia capo Dwight 'The General' Manfredi is released from prison after 25 years and exiled by his boss to set up shop in Tulsa, Oklahoma.",
    posterPath: "/y13WOeZ2rz2Ezpws0RJ0I8sQpG4.jpg",
    backdropPath: "/v1d3baYqMfyQKxBHXu5Pmu6vTZ3.jpg",
    releaseDate: "2022-11-13",
    voteAverage: 8.3,
    genreIds: [80, 18, 35],
    mediaType: "tv",
  },
  {
    id: 1623160,
    title: "En nombre de otro",
    overview:
      "A man walks into a police station with a confession, but soon reveals a larger scheme that sets off a twisted game connected to an impossible murder.",
    posterPath: "/3WZXLIvgxsz2S9DcGEgsg4mYa5l.jpg",
    backdropPath: "/o8lwVSOsDpSrnxPi3C10lx1bPj3.jpg",
    releaseDate: "2026-12-11",
    voteAverage: 8.4,
    genreIds: [9648, 53, 18],
    mediaType: "movie",
  },
  {
    id: 64840,
    title: "Signal",
    overview:
      "Detectives from the present and a detective from the past communicate via walkie-talkie to solve a long-time unsolved case.",
    posterPath: "/9icDiP3TCTade5zGO6BizxaIp1o.jpg",
    backdropPath: "/qjHOXzsHcsuZBgdlcKiJzHXKGmx.jpg",
    releaseDate: "2016-01-22",
    voteAverage: 8.1,
    genreIds: [80, 9648, 10765, 18],
    mediaType: "tv",
  },
  {
    id: 1765072,
    title: "You Can See Everything",
    overview:
      "Thirty-four days before she's sent to prison, notorious Silicon Valley founder Elizabeth Holmes invites a skeptical film crew to document her every move.",
    posterPath: "/1CfIdJEAm3m1bgZ0jgjmZRxiCi5.jpg",
    backdropPath: "/fnIcdPVaO4JAzfLhv8OVEqFK6a7.jpg",
    releaseDate: "2026-10-16",
    voteAverage: 8.3,
    genreIds: [99],
    mediaType: "movie",
  },
  {
    id: 1255833,
    title: "Whalefall",
    overview:
      "Following the death of his father, Jay Gardiner goes diving off the central Coast of California in search of his remains, but is swallowed by a massive sperm whale. While trapped inside its belly with only one hour of oxygen left, Jay comes to realize that his home is the key to his escape.",
    posterPath: "/vjTYUTgh9nO88i6HZ4YPRhiFL05.jpg",
    backdropPath: "/uCA9Uz9Iq7PxCc21S5cRrjyEn2x.jpg",
    releaseDate: "2026-07-29",
    voteAverage: 7.2,
    genreIds: [53],
    mediaType: "movie",
  },
];

/** Romance has no entries in the captured trending seed; map it to drama-romance adjacent titles actually present above rather than inventing poster paths. */
export function getFallbackMovies(slug: string): Movie[] {
  const category = getCategory(slug);
  if (!category || category.slug === "trending") return [...FALLBACK_MOVIES];
  if (category.slug === "top-rated") {
    return [...FALLBACK_MOVIES].sort(
      (a, b) => (b.voteAverage ?? 0) - (a.voteAverage ?? 0),
    );
  }
  if (category.slug === "tv-movie") {
    return FALLBACK_MOVIES.filter((m) => m.mediaType === "tv");
  }
  if (category.slug === "romance") {
    return FALLBACK_MOVIES.filter((m) => m.genreIds.includes(18)).slice(0, 8);
  }
  if (category.genreId !== undefined) {
    const matches = FALLBACK_MOVIES.filter((m) =>
      m.genreIds.includes(category.genreId as number),
    );
    return matches.length > 0 ? matches : [...FALLBACK_MOVIES];
  }
  return [...FALLBACK_MOVIES];
}

export function searchFallbackMovies(query: string): Movie[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return FALLBACK_MOVIES.filter(
    (m) =>
      m.title.toLowerCase().includes(q) ||
      m.overview.toLowerCase().includes(q),
  );
}
