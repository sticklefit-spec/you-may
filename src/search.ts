import {
  allCategories,
  canonicalKey,
  getCategory,
  hrefForCategory,
  listings,
  type IndexedCategory,
} from "./data/directory";
import {
  allGoogleCategories,
  getGoogleCategory,
  googleEntries,
  googlePathLabel,
  type IndexedGoogleCategory,
} from "./data/google2000";
import type { GoogleEntry, Listing, SearchSource } from "./types";

export type CategoryHit = {
  key: string;
  namePath: string[];
  href: string;
  see: boolean;
  score: number;
};

export type SiteHit = {
  listing: Listing;
  score: number;
};

export type SearchResults = {
  query: string;
  scope: string;
  scopeValid: boolean;
  categories: CategoryHit[];
  sites: SiteHit[];
  totalCategories: number;
  totalSites: number;
};

export type GoogleHit = {
  entry: GoogleEntry;
  score: number;
};

export type GoogleSearchResults = {
  query: string;
  pages: GoogleHit[];
  totalPages: number;
  categories: CategoryHit[];
  totalCategories: number;
};

export type CombinedSearchResults = {
  query: string;
  scope: string;
  source: SearchSource;
  yahoo: SearchResults | null;
  google: GoogleSearchResults | null;
};

export type SearchLimits = {
  categoryLimit?: number;
  siteLimit?: number;
};

function norm(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/^the\s+/, "");
}

function tokensOf(query: string): string[] {
  return query
    .toLowerCase()
    .split(/\s+/)
    .map((token) => token.trim())
    .filter((token) => token.length > 0);
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function wordHit(haystack: string, token: string): boolean {
  const pattern = new RegExp(`(?:^|[^a-z0-9])${escapeRegExp(token)}(?:[^a-z0-9]|$)`, "i");
  return pattern.test(haystack);
}

function wordsOf(haystack: string): string[] {
  return haystack
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((word) => word.length > 0);
}

function tokenHits(haystack: string, token: string): boolean {
  const needle = token.toLowerCase();
  const words = wordsOf(haystack);
  if (words.some((word) => word === needle || word.startsWith(needle))) return true;
  // Hyphenated queries such as "k-12", and longer fragments, may sit inside a URL or a compound.
  if (/[^a-z0-9]/.test(needle) && haystack.toLowerCase().includes(needle)) return true;
  if (needle.length >= 5 && haystack.toLowerCase().includes(needle)) return true;
  return false;
}

function allTokensHit(haystack: string, tokens: string[]): boolean {
  return tokens.every((token) => tokenHits(haystack, token));
}

export function normalizeScope(scope: string): { scope: string; valid: boolean } {
  if (!scope || scope === "all") return { scope: "all", valid: true };
  const category = getCategory(scope);
  if (!category) return { scope: "all", valid: false };
  return { scope: canonicalKey(scope), valid: true };
}

function inScope(key: string, scope: string): boolean {
  if (scope === "all") return true;
  return key === scope || key.startsWith(`${scope}/`);
}

function phraseScore(text: string, query: string): number {
  const needle = norm(query);
  const hay = norm(text);
  if (!needle || !hay) return 0;
  if (hay === needle) return 2000;
  if (hay.startsWith(needle)) return 900;
  if (hay.includes(needle)) return 500;
  return 0;
}

function categoryHaystack(category: IndexedCategory): string {
  return [
    category.node.name,
    category.namePath.join(" "),
    category.key.replace(/-/g, " "),
    category.node.description ?? "",
  ].join(" ");
}

function listingHaystack(listing: Listing): string {
  const category = getCategory(listing.path.join("/"));
  return [
    listing.title,
    listing.description,
    listing.url,
    ...(listing.aka ?? []),
    category?.namePath.join(" ") ?? "",
    listing.path.join(" ").replace(/-/g, " "),
  ].join(" ");
}

function scoreCategory(category: IndexedCategory, query: string, tokens: string[]): number {
  let score = phraseScore(category.node.name, query);
  if (norm(category.namePath.join(" ")) === norm(query)) score += 1600;
  for (const token of tokens) {
    if (wordHit(category.node.name, token)) score += 220;
    if (wordHit(category.namePath.join(" "), token)) score += 80;
    if ((category.node.description ?? "").toLowerCase().includes(token)) score += 20;
  }
  if (tokens.every((token) => wordHit(category.node.name, token) || norm(category.node.name).includes(norm(token)))) {
    score += 120;
  }
  return score;
}

function scoreListing(listing: Listing, query: string, tokens: string[]): number {
  let score = phraseScore(listing.title, query);
  const akaHit = (listing.aka ?? []).some((alias) => norm(alias) === norm(query) && norm(query).length > 0);
  if (akaHit) score += 1500;
  const category = getCategory(listing.path.join("/"));
  if (category && norm(category.node.name) === norm(query) && norm(query).length > 0) score += 700;

  for (const token of tokens) {
    if (wordHit(listing.title, token)) score += 180;
    else if (listing.title.toLowerCase().includes(token)) score += 90;
    if ((listing.aka ?? []).some((alias) => alias.toLowerCase().includes(token))) score += 70;
    if (category && wordHit(category.namePath.join(" "), token)) score += 40;
    if (listing.description.toLowerCase().includes(token)) score += 25;
    if (listing.url.toLowerCase().includes(token)) score += 15;
  }
  return score;
}

export function searchDirectory(
  query: string,
  scopeInput: string,
  limits: SearchLimits = {},
): SearchResults {
  const trimmed = query.trim().slice(0, 200);
  const { scope, valid } = normalizeScope(scopeInput);
  const tokens = tokensOf(trimmed);
  const categoryLimit = limits.categoryLimit ?? 20;
  const siteLimit = limits.siteLimit ?? 50;

  if (!trimmed || tokens.length === 0) {
    return {
      query: trimmed,
      scope,
      scopeValid: valid,
      categories: [],
      sites: [],
      totalCategories: 0,
      totalSites: 0,
    };
  }

  const categoryHits: CategoryHit[] = [];
  for (const category of allCategories()) {
    if (!inScope(category.key, scope) && !(category.node.see && inScope(category.node.see, scope))) {
      continue;
    }
    // A cross-reference is in scope when the category that lists it is in scope.
    if (!inScope(category.key, scope)) continue;
    const haystack = categoryHaystack(category);
    if (!allTokensHit(haystack, tokens)) continue;
    const score = scoreCategory(category, trimmed, tokens);
    if (score <= 0) continue;
    categoryHits.push({
      key: category.key,
      namePath: category.namePath,
      href: hrefForCategory(category),
      see: Boolean(category.node.see),
      score,
    });
  }

  const siteHits: SiteHit[] = [];
  for (const listing of listings) {
    const key = listing.path.join("/");
    if (!inScope(key, scope)) continue;
    const haystack = listingHaystack(listing);
    if (!allTokensHit(haystack, tokens)) continue;
    const score = scoreListing(listing, trimmed, tokens);
    if (score <= 0) continue;
    siteHits.push({ listing, score });
  }

  categoryHits.sort(
    (a, b) => b.score - a.score || a.namePath.join(" ").localeCompare(b.namePath.join(" ")),
  );
  siteHits.sort(
    (a, b) => b.score - a.score || a.listing.title.localeCompare(b.listing.title),
  );

  return {
    query: trimmed,
    scope,
    scopeValid: valid,
    categories: categoryHits.slice(0, categoryLimit),
    sites: siteHits.slice(0, siteLimit),
    totalCategories: categoryHits.length,
    totalSites: siteHits.length,
  };
}

function googleCategoryHaystack(category: IndexedGoogleCategory): string {
  return [
    category.node.name,
    category.namePath.join(" "),
    category.key.replace(/-/g, " "),
    category.node.description ?? "",
  ].join(" ");
}

function googleEntryHaystack(entry: GoogleEntry): string {
  return [
    entry.title,
    entry.snippet,
    entry.url,
    ...(entry.aka ?? []),
    googlePathLabel(entry.path),
    entry.path.join(" ").replace(/-/g, " "),
  ].join(" ");
}

function scoreGoogleEntry(entry: GoogleEntry, query: string, tokens: string[]): number {
  let score = phraseScore(entry.title, query);
  const akaHit = (entry.aka ?? []).some((alias) => norm(alias) === norm(query) && norm(query).length > 0);
  if (akaHit) score += 1500;
  const category = getGoogleCategory(entry.path.join("/"));
  if (category && norm(category.node.name) === norm(query) && norm(query).length > 0) score += 700;

  for (const token of tokens) {
    if (wordHit(entry.title, token)) score += 180;
    else if (entry.title.toLowerCase().includes(token)) score += 90;
    if ((entry.aka ?? []).some((alias) => alias.toLowerCase().includes(token))) score += 70;
    if (category && wordHit(category.namePath.join(" "), token)) score += 40;
    if (entry.snippet.toLowerCase().includes(token)) score += 25;
    if (entry.url.toLowerCase().includes(token)) score += 15;
  }
  return score;
}

function scoreGoogleCategory(category: IndexedGoogleCategory, query: string, tokens: string[]): number {
  let score = phraseScore(category.node.name, query);
  if (norm(category.namePath.join(" ")) === norm(query)) score += 1600;
  for (const token of tokens) {
    if (wordHit(category.node.name, token)) score += 220;
    if (wordHit(category.namePath.join(" "), token)) score += 80;
    if ((category.node.description ?? "").toLowerCase().includes(token)) score += 20;
  }
  if (tokens.every((token) => wordHit(category.node.name, token) || norm(category.node.name).includes(norm(token)))) {
    score += 120;
  }
  return score;
}

export function searchGoogle(query: string, limits: SearchLimits = {}): GoogleSearchResults {
  const trimmed = query.trim().slice(0, 200);
  const tokens = tokensOf(trimmed);
  const categoryLimit = limits.categoryLimit ?? 12;
  const siteLimit = limits.siteLimit ?? 50;

  if (!trimmed || tokens.length === 0) {
    return {
      query: trimmed,
      pages: [],
      totalPages: 0,
      categories: [],
      totalCategories: 0,
    };
  }

  const categoryHits: CategoryHit[] = [];
  for (const category of allGoogleCategories()) {
    const haystack = googleCategoryHaystack(category);
    if (!allTokensHit(haystack, tokens)) continue;
    const score = scoreGoogleCategory(category, trimmed, tokens);
    if (score <= 0) continue;
    categoryHits.push({
      key: category.key,
      namePath: category.namePath,
      href: `#/google/${category.key}`,
      see: false,
      score,
    });
  }

  const pageHits: GoogleHit[] = [];
  for (const entry of googleEntries) {
    const haystack = googleEntryHaystack(entry);
    if (!allTokensHit(haystack, tokens)) continue;
    const score = scoreGoogleEntry(entry, trimmed, tokens);
    if (score <= 0) continue;
    pageHits.push({ entry, score });
  }

  categoryHits.sort(
    (a, b) => b.score - a.score || a.namePath.join(" ").localeCompare(b.namePath.join(" ")),
  );
  pageHits.sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title));

  return {
    query: trimmed,
    pages: pageHits.slice(0, siteLimit),
    totalPages: pageHits.length,
    categories: categoryHits.slice(0, categoryLimit),
    totalCategories: categoryHits.length,
  };
}

export function searchCombined(
  query: string,
  scope: string,
  source: SearchSource,
  limits: SearchLimits = {},
): CombinedSearchResults {
  return {
    query: query.trim().slice(0, 200),
    scope,
    source,
    yahoo: source === "google" ? null : searchDirectory(query, scope, limits),
    google: source === "yahoo" ? null : searchGoogle(query, limits),
  };
}
