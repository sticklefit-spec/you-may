export type Badge = "cool" | "new";

/** Which index a search runs against. `both` is the 2000 Yahoo layout. */
export type SearchSource = "yahoo" | "google" | "both";

export type Listing = {
  id: string;
  title: string;
  url: string;
  description: string;
  path: string[];
  badges?: Badge[];
  year?: number;
  aka?: string[];
};

/**
 * One page in the curated Google 2000-era reconstruction.
 * Snippets are written in the short, extract-like style of early Google results.
 */
export type GoogleEntry = {
  id: string;
  title: string;
  url: string;
  snippet: string;
  /** Google Directory / DMOZ-style path, e.g. ["computers", "internet"]. */
  path: string[];
  aka?: string[];
};

export type CategoryNode = {
  name: string;
  slug: string;
  description?: string;
  /** Absolute slug path this entry cross-references, shown with a trailing @. */
  see?: string;
  children?: CategoryNode[];
};

export type Route =
  | { type: "home" }
  | { type: "category"; path: string[] }
  | { type: "search"; q: string; scope: string; source: SearchSource }
  | { type: "cool" }
  | { type: "new" }
  | { type: "random"; id: string | null }
  | { type: "google"; path: string[] }
  | { type: "similar"; id: string };
