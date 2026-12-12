import { expect, test, type Page } from "@playwright/test";

function trackConsoleErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(String(error)));
  return errors;
}

async function firstCardTitle(page: Page): Promise<string> {
  const heading = page.locator("article h3 button").first();
  return (await heading.innerText()).trim();
}

test("home renders hero and movie cards with zero console errors", async ({ page }) => {
  const errors = trackConsoleErrors(page);
  await page.goto("/");

  await expect(page).toHaveTitle(/MovieMind/);
  const heroHeading = page.getByRole("heading", { level: 1 }).first();
  await expect(heroHeading).toBeVisible();
  expect((await heroHeading.innerText()).trim().length).toBeGreaterThan(0);

  const cards = page.locator("article");
  expect(await cards.count()).toBeGreaterThan(0);
  await expect(cards.first().locator("img")).toBeVisible();

  // Original app rendered a blank hero + empty grid without a key; the
  // rebuilt app must always render real titles, and must label fallback
  // data honestly whenever it is served.
  const apiResponse = await page.request.get("/api/movies?category=trending");
  const apiBody = (await apiResponse.json()) as { source: string };
  if (apiBody.source === "fallback") {
    await expect(page.getByTestId("data-source-note")).toBeVisible();
  } else {
    await expect(page.getByTestId("data-source-note")).toHaveCount(0);
  }

  expect(errors).toEqual([]);
});

test("category nav links filter the catalogue", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Comedy", exact: true }).click();
  await expect(page).toHaveURL(/category=comedy/);
  await expect(
    page.getByRole("heading", { name: "Comedy", level: 2 }),
  ).toBeVisible();
  expect(await page.locator("article").count()).toBeGreaterThan(0);
  await expect(
    page.getByRole("link", { name: "Comedy", exact: true }),
  ).toHaveAttribute("aria-current", "page");
});

test("legacy ?results= URLs redirect to modern category slugs", async ({ page }) => {
  await page.goto("/?results=Sky_Fi");
  await expect(page).toHaveURL(/category=sci-fi/);
  await expect(page.getByRole("heading", { name: "Sci-Fi", level: 2 })).toBeVisible();

  await page.goto("/?results=top_rated");
  await expect(page).toHaveURL(/category=top-rated/);
  await expect(page.getByRole("heading", { name: "Top Rated", level: 2 })).toBeVisible();

  await page.goto("/?results=action_movies");
  await expect(page).toHaveURL(/category=action/);
});

test("search finds movies and shows an empty state for nonsense queries", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Search movies").fill("Dune");
  await page.getByLabel("Search movies").press("Enter");

  await expect(page).toHaveURL(/q=Dune/);
  await expect(page.getByRole("heading", { name: /Results for "Dune"/ })).toBeVisible();
  const titles = await page.locator("article h3 button").allInnerTexts();
  expect(titles.some((t) => t.includes("Dune"))).toBe(true);

  await page.goto("/?q=zzzzqqqqx");
  await expect(page.getByText("No movies found")).toBeVisible();
  await expect(page.getByRole("link", { name: "Clear search", exact: true })).toBeVisible();
  await page.getByRole("link", { name: "Clear search", exact: true }).click();
  await expect(page).toHaveURL(/\/$/);
});

test("favourites can be added, persist across reload, and be removed", async ({ page }) => {
  await page.goto("/");
  const title = await firstCardTitle(page);
  // Scope to the first card: the drawer reuses similar accessible names.
  const card = page.locator("article").first();
  const toggle = card.getByRole("button", {
    name: new RegExp(`Add ${escapeRegExp(title)} to favourites`),
  });
  await toggle.click();
  await expect(page.getByRole("status")).toContainText("Added");
  await expect(
    card.getByRole("button", { name: new RegExp(`Remove ${escapeRegExp(title)} from favourites`) }),
  ).toHaveAttribute("aria-pressed", "true");

  await page.reload();
  await expect(
    page.locator("article").first().getByRole("button", {
      name: new RegExp(`Remove ${escapeRegExp(title)} from favourites`),
    }),
  ).toHaveAttribute("aria-pressed", "true");

  await page.getByRole("button", { name: /Open your favourites \(1 saved\)/ }).click();
  const drawer = page.getByRole("dialog", { name: /Your favourites/ });
  await expect(drawer).toBeVisible();
  await expect(drawer.getByText(title)).toBeVisible();

  await drawer.getByRole("button", { name: new RegExp(`Remove ${escapeRegExp(title)}`) }).click();
  await expect(drawer.getByText("No favourites yet")).toBeVisible();
});

test("legacy localStorage favourites key is migrated", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem(
      "movies",
      JSON.stringify([
        {
          id: 999001,
          title: "Legacy Film",
          overview: "Saved by the old app",
          poster_path: null,
          backdrop_path: null,
          release_date: "2001-01-01",
          vote_average: 9,
          genre_ids: [18],
          media_type: "movie",
        },
      ]),
    );
  });
  await page.goto("/");
  await page.getByRole("button", { name: /Open your favourites \(1 saved\)/ }).click();
  await expect(page.getByRole("dialog").getByText("Legacy Film")).toBeVisible();
});

test("movie detail dialog opens from a card and closes with Escape", async ({ page }) => {
  await page.goto("/");
  const title = await firstCardTitle(page);
  await page.getByRole("button", { name: `View details for ${title}` }).click();

  const dialog = page.getByRole("dialog", { name: title });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("button", { name: /favourites/ }).first()).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("theme toggle switches to dark and persists across reload", async ({ page }) => {
  await page.goto("/");
  const toggle = page.getByRole("button", { name: /theme$/i });
  await toggle.click();
  await expect
    .poll(() => page.evaluate(() => document.documentElement.classList.contains("dark")))
    .toBe(true);

  await page.reload();
  await expect
    .poll(() => page.evaluate(() => document.documentElement.classList.contains("dark")))
    .toBe(true);

  await page.getByRole("button", { name: /Switch to light theme/ }).click();
  await expect
    .poll(() => page.evaluate(() => document.documentElement.classList.contains("dark")))
    .toBe(false);
});

test("api routes validate input and report the data source", async ({ request }) => {
  const badCategory = await request.get("/api/movies?category=bogus");
  expect(badCategory.status()).toBe(400);
  const badCategoryBody = (await badCategory.json()) as { validCategories: string[] };
  expect(badCategoryBody.validCategories).toContain("sci-fi");

  const comedy = await request.get("/api/movies?category=comedy");
  expect(comedy.status()).toBe(200);
  const comedyBody = (await comedy.json()) as {
    source: string;
    count: number;
    results: unknown[];
  };
  expect(["tmdb", "fallback"]).toContain(comedyBody.source);
  expect(comedyBody.count).toBeGreaterThan(0);
  expect(comedyBody.results).toHaveLength(comedyBody.count);

  const missingQuery = await request.get("/api/search");
  expect(missingQuery.status()).toBe(400);

  const search = await request.get("/api/search?q=dune");
  expect(search.status()).toBe(200);
  const searchBody = (await search.json()) as { count: number; results: { title: string }[] };
  expect(searchBody.count).toBeGreaterThan(0);
  expect(searchBody.results.some((r) => r.title.includes("Dune"))).toBe(true);

  const hello = await request.get("/api/hello");
  expect(hello.status()).toBe(200);
  await expect(hello.json()).resolves.toEqual({ name: "John Doe" });
});

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
