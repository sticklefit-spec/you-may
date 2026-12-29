import { categoryTree, homePicks } from "./categories";
import { listings } from "./listings";
import type { CategoryNode, Listing } from "../types";

export type IndexedCategory = {
  node: CategoryNode;
  slugPath: string[];
  key: string;
  ancestors: IndexedCategory[];
  namePath: string[];
};

const index = new Map<string, IndexedCategory>();

function walk(nodes: CategoryNode[], ancestors: IndexedCategory[]): void {
  for (const node of nodes) {
    const slugPath = [...ancestors.map((item) => item.node.slug), node.slug];
    const item: IndexedCategory = {
      node,
      slugPath,
      key: slugPath.join("/"),
      ancestors,
      namePath: [...ancestors.map((item) => item.node.name), node.name],
    };
    if (index.has(item.key)) {
      throw new Error(`Duplicate category path ${item.key}`);
    }
    index.set(item.key, item);
    if (node.children) walk(node.children, [...ancestors, item]);
  }
}

walk(categoryTree, []);

for (const listing of listings) {
  const key = listing.path.join("/");
  const category = index.get(key);
  if (!category) throw new Error(`Listing ${listing.id} has unknown path ${key}`);
  if (category.node.see) {
    throw new Error(`Listing ${listing.id} is filed under a cross-reference`);
  }
}

const seenIds = new Set<string>();
const seenUrls = new Set<string>();
for (const listing of listings) {
  if (seenIds.has(listing.id)) throw new Error(`Duplicate listing id ${listing.id}`);
  if (seenUrls.has(listing.url)) throw new Error(`Duplicate listing url ${listing.url}`);
  seenIds.add(listing.id);
  seenUrls.add(listing.url);
}

const counts = new Map<string, number>();
const byPath = new Map<string, Listing[]>();

for (const listing of listings) {
  const key = listing.path.join("/");
  const bucket = byPath.get(key) ?? [];
  bucket.push(listing);
  byPath.set(key, bucket);
  for (let i = 1; i <= listing.path.length; i += 1) {
    const prefix = listing.path.slice(0, i).join("/");
    counts.set(prefix, (counts.get(prefix) ?? 0) + 1);
  }
}

for (const bucket of byPath.values()) {
  bucket.sort((a, b) => compareTitles(a.title, b.title));
}

export const topLevel: IndexedCategory[] = categoryTree.map((node) => {
  const item = index.get(node.slug);
  if (!item) throw new Error(`Missing top-level category ${node.slug}`);
  return item;
});

export function getCategory(key: string): IndexedCategory | undefined {
  return index.get(key.toLowerCase());
}

export function allCategories(): IndexedCategory[] {
  return [...index.values()];
}

export function childCategories(category: IndexedCategory): IndexedCategory[] {
  return (category.node.children ?? []).map((child) => {
    const item = index.get(`${category.key}/${child.slug}`);
    if (!item) throw new Error(`Missing child ${category.key}/${child.slug}`);
    return item;
  });
}

export function listingsHere(key: string): Listing[] {
  return byPath.get(key) ?? [];
}

export function siteCount(key: string): number {
  return counts.get(key) ?? 0;
}

export function pathLabel(path: string[]): string {
  const category = index.get(path.join("/"));
  if (!category) return path.join(" : ");
  return category.namePath.join(" : ");
}

export function canonicalKey(key: string): string {
  const category = index.get(key);
  if (!category) return key;
  return category.node.see ?? category.key;
}

export function hrefForCategory(category: IndexedCategory): string {
  const key = category.node.see ?? category.key;
  return `#/${key}`;
}

export function homePick(topKey: string, relative: string): IndexedCategory | undefined {
  return index.get(`${topKey}/${relative}`);
}

export function picksFor(topKey: string): IndexedCategory[] {
  const picks = homePicks[topKey] ?? [];
  return picks
    .map((relative) => homePick(topKey, relative))
    .filter((item): item is IndexedCategory => item !== undefined);
}

export function compareTitles(a: string, b: string): number {
  const norm = (value: string) => value.toLowerCase().replace(/^the\s+/, "");
  return norm(a).localeCompare(norm(b));
}

export function listingById(id: string): Listing | undefined {
  return listings.find((listing) => listing.id === id);
}

export function randomListing(excludeId?: string | null): Listing {
  const pool = excludeId ? listings.filter((listing) => listing.id !== excludeId) : listings;
  const pick = pool[Math.floor(Math.random() * pool.length)];
  if (!pick) throw new Error("Directory has no listings");
  return pick;
}

export { listings };
