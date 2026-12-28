import type { Route } from "./types";

export function parseHash(hash: string): Route {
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
    };
  }
  if (path === "cool") return { type: "cool" };
  if (path === "new") return { type: "new" };
  if (path === "random") return { type: "random", id: params.get("id") };
  return {
    type: "category",
    path: path
      .split("/")
      .filter(Boolean)
      .map((segment) => segment.toLowerCase()),
  };
}

export function buildSearchHash(query: string, scope: string): string {
  const params = new URLSearchParams();
  params.set("q", query);
  params.set("scope", scope || "all");
  return `#/search?${params.toString()}`;
}

export function categoryHash(key: string): string {
  return `#/${key}`;
}

export function randomHash(id: string): string {
  return `#/random?id=${encodeURIComponent(id)}`;
}
