import type { Metadata } from "next";
import Script from "next/script";
import type { ReactNode } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FavouritesProvider } from "@/lib/favourites";
import { THEME_STORAGE_KEY } from "@/lib/theme";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://movie-mind.vercel.app";
const DESCRIPTION =
  "MovieMind helps you find your next favourite film: browse trending and top-rated movies by genre, search the catalogue, and save films to a personal favourites list.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "MovieMind — Find your next favourite film",
    template: "%s | MovieMind",
  },
  description: DESCRIPTION,
  keywords: ["movies", "films", "TMDB", "trending movies", "top rated", "favourites"],
  openGraph: {
    type: "website",
    siteName: "MovieMind",
    title: "MovieMind — Find your next favourite film",
    description: DESCRIPTION,
    url: SITE_URL,
    images: [{ url: "/Image.jpg", width: 1200, height: 600, alt: "MovieMind" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "MovieMind — Find your next favourite film",
    description: DESCRIPTION,
    images: ["/Image.jpg"],
  },
};

// Runs before first paint so the stored/OS theme applies without a flash.
const themeInitScript = `
try {
  var stored = localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});
  var dark = stored ? stored === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  if (dark) document.documentElement.classList.add("dark");
} catch (e) {}
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex min-h-dvh flex-col font-sans">
        <Script id="theme-init" strategy="beforeInteractive">
          {themeInitScript}
        </Script>
        <FavouritesProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </FavouritesProvider>
      </body>
    </html>
  );
}
