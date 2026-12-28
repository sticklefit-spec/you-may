export type Badge = "cool" | "new";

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
  | { type: "search"; q: string; scope: string }
  | { type: "cool" }
  | { type: "new" }
  | { type: "random"; id: string | null };
