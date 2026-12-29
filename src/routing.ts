import type { Route, SearchSource } from "./types";

const SOURCES = new Set<SearchSource>(["yahoo", "google", "both"]);

export function parseSource(value: string | null | undefined, fallback: SearchSource = "yahoo"): SearchSource {
  if (value && SOURCES.has(value as SearchSource)) return value as SearchSource;
  return fallback;
}

export function parseHash(hash: string, defaultSource: SearchSource = "yahoo"): Route {
  const raw = hash.startsWith("#") ? hash.slice(1) : hash;
  const queryIndex = raw.indexOf("?");
  const pathPart = queryIndex >= 0 ? raw.slice(0, queryIndex) : raw;
  const queryPart = queryIndex >= 0 ? raw.slice(queryIndex + 1) : "";

  let path = pathPart;
  try {
    path = decodeURIComponent(pathPart);
  } catch {
    path = pathPart;
  }
  path = path.replace(/^\/+/, "").replace(/\/+$/, "");
  const params = new URLSearchParams(queryPart);

  if (path === "") return { type: "home" };
  if (path === "search") {
    return {
      type: "search",
      q: (params.get("q") ?? "").slice(0, 200),
      scope: params.get("scope") || "all",
      source: parseSource(params.get("source"), defaultSource),
    };
  }
  if (path === "cool") return { type: "cool" };
  if (path === "new") return { type: "new" };
  if (path === "random") return { type: "random", id: params.get("id") };
  if (path === "similar") {
    return { type: "similar", id: (params.get("id") ?? "").slice(0, 80) };
  }
  if (path === "google" || path.startsWith("google/")) {
    const rest = path === "google" ? [] : path.slice("google/".length).split("/").filter(Boolean);
    return {
      type: "google",
      path: rest.map((segment) => segment.toLowerCase()),
    };
  }
  return {
    type: "category",
    path: path
      .split("/")
      .filter(Boolean)
      .map((segment) => segment.toLowerCase()),
  };
}

export function buildSearchHash(query: string, scope: string, source: SearchSource = "yahoo"): string {
  const params = new URLSearchParams();
  params.set("q", query);
  params.set("scope", scope || "all");
  params.set("source", source);
  return `#/search?${params.toString()}`;
}

export function categoryHash(key: string): string {
  return `#/${key}`;
}

export function googleHash(path: string[] = []): string {
  return path.length > 0 ? `#/google/${path.join("/")}` : "#/google";
}

export function similarHash(id: string): string {
  return `#/similar?id=${encodeURIComponent(id)}`;
}

export function randomHash(id: string): string {
  return `#/random?id=${encodeURIComponent(id)}`;
}
