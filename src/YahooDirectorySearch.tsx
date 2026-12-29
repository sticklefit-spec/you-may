import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import "./styles.css";
import { canonicalKey, getCategory, listingById, listings, randomListing } from "./data/directory";
import { googleEntries, googleEntryById, similarGoogleEntries } from "./data/google2000";
import { buildSearchHash, parseHash, parseSource, randomHash } from "./routing";
import { searchCombined } from "./search";
import type { Route, SearchSource } from "./types";
import { DirectoryHeader, type ScopeChoice } from "./ui/Header";
import { GoogleDirectoryView } from "./ui/GoogleDirectory";
import { GoogleResult, GoogleWordmark } from "./ui/GoogleResults";
import {
  CategoryView,
  CoolView,
  HomeView,
  NewView,
  RandomView,
  SearchView,
} from "./ui/Views";

export type YahooDirectorySearchProps = {
  /** `page` fills the window. `embed` sits inside another layout as a widget. */
  variant?: "page" | "embed";
  className?: string;
  /** When false, the document title is left alone. Defaults to true for `page` and false for `embed`. */
  manageTitle?: boolean;
  /**
   * Default search source when the hash does not name one.
   * `yahoo` is the directory, `google` is the reconstructed 2000 web index, `both` is Yahoo in 2000.
   */
  source?: SearchSource;
};

function readRoute(defaultSource: SearchSource): Route {
  if (typeof window === "undefined") return { type: "home" };
  return parseHash(window.location.hash, defaultSource);
}

function titleFor(route: Route): string {
  if (route.type === "home") return "Directory! — Yahoo! Directory index";
  if (route.type === "search") {
    const q = route.q.trim();
    if (route.source === "google") return q ? `${q} — Google Web Search (2000)` : "Google Web Search (2000)";
    if (route.source === "both") return q ? `${q} — Directory! and web search` : "Search — Directory!";
    return q ? `${q} — Directory! search` : "Search — Directory!";
  }
  if (route.type === "cool") return "Cool Links — Directory!";
  if (route.type === "new") return "What's New — Directory!";
  if (route.type === "random") return "Random Link — Directory!";
  if (route.type === "google") {
    return route.path.length === 0 ? "Google Directory — Directory!" : `${route.path.at(-1)} — Google Directory`;
  }
  if (route.type === "similar") return "Similar pages — Google Web Search (2000)";
  const category = getCategory(route.path.join("/"));
  return category ? `${category.node.name} — Directory!` : "Not in the directory — Directory!";
}

export function YahooDirectorySearch({
  variant = "page",
  className,
  manageTitle,
  source: sourceProp,
}: YahooDirectorySearchProps) {
  const defaultSource = parseSource(sourceProp, "yahoo");
  const [route, setRoute] = useState<Route>(() => readRoute(defaultSource));
  const [source, setSource] = useState<SearchSource>(() => {
    const initial = readRoute(defaultSource);
    return initial.type === "search" ? initial.source : defaultSource;
  });
  const [draft, setDraft] = useState(() => {
    const initial = readRoute(defaultSource);
    return initial.type === "search" ? initial.q : "";
  });
  const [preferCategoryScope, setPreferCategoryScope] = useState(() => {
    const initial = readRoute(defaultSource);
    return initial.type === "search" && initial.scope !== "all";
  });
  const [lastCategory, setLastCategory] = useState<string | null>(() => {
    const initial = readRoute(defaultSource);
    return initial.type === "category" ? initial.path.join("/") : null;
  });

  const inputRef = useRef<HTMLInputElement | null>(null);
  const mainRef = useRef<HTMLElement | null>(null);
  const mainId = useId();
  const shouldTitle = manageTitle ?? variant === "page";

  const navigate = useCallback(
    (to: string, mode: "push" | "replace" = "push") => {
      const url = to.startsWith("#") ? to : `#${to}`;
      if (mode === "replace") history.replaceState(null, "", url);
      else history.pushState(null, "", url);
      const next = parseHash(url, defaultSource);
      setRoute(next);
      if (next.type === "search") {
        setDraft(next.q);
        setSource(next.source);
      } else if (mode === "push") {
        setDraft("");
      }
    },
    [defaultSource],
  );

  useEffect(() => {
    const sync = () => {
      const next = parseHash(window.location.hash, defaultSource);
      setRoute(next);
      if (next.type === "search") {
        setDraft(next.q);
        setPreferCategoryScope(next.scope !== "all");
        setSource(next.source);
      } else {
        setDraft("");
      }
    };
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
    };
  }, [defaultSource]);

  useEffect(() => {
    if (route.type !== "category") return;
    const key = route.path.join("/");
    const category = getCategory(key);
    if (category?.node.see) {
      navigate(`#/${category.node.see}`, "replace");
      return;
    }
    if (category) setLastCategory(category.key);
  }, [route, navigate]);

  useEffect(() => {
    if (route.type === "search") setPreferCategoryScope(route.scope !== "all");
  }, [route]);

  useEffect(() => {
    if (route.type !== "random" || route.id) return;
    navigate(randomHash(randomListing().id), "replace");
  }, [route, navigate]);

  useEffect(() => {
    if (!shouldTitle) return;
    document.title = titleFor(route);
  }, [route, shouldTitle]);

  const scrollKey =
    route.type === "search"
      ? `search:${route.scope}:${route.source}`
      : route.type === "category"
        ? `category:${route.path.join("/")}`
        : route.type === "google"
          ? `google:${route.path.join("/")}`
          : route.type === "similar"
            ? `similar:${route.id}`
          : route.type === "random"
            ? `random:${route.id ?? ""}`
            : route.type;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [scrollKey]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) {
        return;
      }
      event.preventDefault();
      inputRef.current?.focus();
      inputRef.current?.select();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const scopeCategoryKey = useMemo(() => {
    if (route.type === "category") {
      const category = getCategory(route.path.join("/"));
      if (category && !category.node.see) return category.key;
    }
    if (route.type === "search" && route.scope !== "all") {
      const category = getCategory(route.scope);
      if (category) return canonicalKey(route.scope);
    }
    if (lastCategory && getCategory(lastCategory)) return lastCategory;
    return null;
  }, [route, lastCategory]);

  const showScopeToggle =
    source !== "google" &&
    (route.type === "category" ||
      (route.type === "search" && (route.scope !== "all" || Boolean(scopeCategoryKey))));

  const categoryLabel =
    showScopeToggle && scopeCategoryKey
      ? (getCategory(scopeCategoryKey)?.namePath.join(" : ") ?? null)
      : null;

  const scopeChoice: ScopeChoice = preferCategoryScope && categoryLabel ? "category" : "all";

  const activeScope = scopeChoice === "category" && scopeCategoryKey ? scopeCategoryKey : "all";

  const results = useMemo(() => {
    if (route.type !== "search") return null;
    return searchCombined(route.q, route.scope, route.source);
  }, [route]);

  const suggestions = useMemo(() => {
    if (route.type === "search") return null;
    if (draft.trim().length < 2) return null;
    return searchCombined(draft, activeScope, source, { categoryLimit: 4, siteLimit: 5 });
  }, [draft, activeScope, route.type, source]);

  const submitSearch = useCallback(() => {
    const query = draft.trim();
    if (!query) {
      inputRef.current?.focus();
      return;
    }
    const scope =
      source !== "google" && preferCategoryScope && scopeCategoryKey && categoryLabel
        ? scopeCategoryKey
        : "all";
    navigate(buildSearchHash(query, scope, source), route.type === "search" ? "replace" : "push");
  }, [draft, preferCategoryScope, scopeCategoryKey, categoryLabel, navigate, route.type, source]);

  const onDraft = useCallback(
    (value: string) => {
      setDraft(value);
      if (route.type === "search") {
        navigate(buildSearchHash(value, route.scope, route.source), "replace");
      }
    },
    [route, navigate],
  );

  const onScope = useCallback(
    (choice: ScopeChoice) => {
      setPreferCategoryScope(choice === "category");
      if (route.type === "search") {
        const scope = choice === "category" && scopeCategoryKey ? scopeCategoryKey : "all";
        navigate(buildSearchHash(draft.trim(), scope, route.source), "replace");
      }
    },
    [route, scopeCategoryKey, draft, navigate],
  );

  const onSource = useCallback(
    (next: SearchSource) => {
      setSource(next);
      if (route.type === "search") {
        navigate(buildSearchHash(draft.trim() || route.q, route.scope, next), "replace");
      }
    },
    [route, draft, navigate],
  );

  const onRandom = useCallback(() => {
    const current = route.type === "random" ? route.id : null;
    navigate(randomHash(randomListing(current).id), "push");
  }, [route, navigate]);

  const randomListingValue =
    route.type === "random" && route.id ? (listingById(route.id) ?? null) : null;

  const quick =
    route.type === "cool" ? "cool" : route.type === "new" ? "new" : route.type === "google" ? "google" : null;

  let body = <HomeView />;
  if (route.type === "category") body = <CategoryView path={route.path} />;
  else if (route.type === "search" && results) {
    body = <SearchView results={results} query={route.q} source={route.source} />;
  } else if (route.type === "cool") body = <CoolView />;
  else if (route.type === "new") body = <NewView />;
  else if (route.type === "google") body = <GoogleDirectoryView path={route.path} />;
  else if (route.type === "similar") {
    const entry = googleEntryById(route.id);
    const similar = entry ? similarGoogleEntries(entry, 12) : [];
    body = (
      <div className="g-page">
        <div className="g-page-head">
          <a href="#/google" className="g-page-logo">
            <GoogleWordmark />
          </a>
          <p className="g-page-note">Similar pages from the reconstructed 2000 Google index.</p>
        </div>
        {entry ? (
          <>
            <p className="lede">
              Pages similar to <strong>{entry.title}</strong>
              {similar.length ? ` — ${similar.length} related ${similar.length === 1 ? "page" : "pages"}` : ""}.
            </p>
            {similar.length === 0 ? (
              <p className="empty">No similar pages in this reconstruction.</p>
            ) : (
              similar.map((item) => <GoogleResult key={item.id} entry={item} query="" />)
            )}
          </>
        ) : (
          <p className="empty">That page is not in the reconstructed index.</p>
        )}
      </div>
    );
  }
  else if (route.type === "random") {
    body = <RandomView listing={randomListingValue} onAnother={onRandom} />;
  }

  const status =
    route.type === "search" && results
      ? [
          results.yahoo
            ? `${results.yahoo.totalCategories} category matches and ${results.yahoo.totalSites} site matches`
            : null,
          results.google
            ? `${results.google.totalPages} web ${results.google.totalPages === 1 ? "page" : "pages"}`
            : null,
        ]
          .filter(Boolean)
          .join(", ") + ` for ${route.q}`
      : "";

  const classes = ["yahoo-dir", variant === "embed" ? "yahoo-dir-embed" : "yahoo-dir-page", className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      <button
        type="button"
        className="skip"
        onClick={() => mainRef.current?.focus()}
      >
        Skip to content
      </button>
      <div className="yd-stripe" aria-hidden="true" />
      <DirectoryHeader
        draft={draft}
        onDraft={onDraft}
        onSubmit={submitSearch}
        scopeChoice={scopeChoice}
        onScope={onScope}
        source={route.type === "search" ? route.source : source}
        onSource={onSource}
        categoryLabel={categoryLabel}
        inputRef={inputRef}
        suggestions={suggestions}
        onSeeAll={submitSearch}
        onRandom={onRandom}
        quick={quick}
      />
      <div className="yd-wrap">
        <main id={mainId} ref={mainRef} tabIndex={-1} className="yd-main">
          {body}
        </main>
        <footer className="yd-foot">
          <p>
            Directory! is an unofficial homage to the Yahoo! Directory of 1994–1999. This is a curated
            educational index of {listings.length} enduring sites, not the original directory and not
            affiliated with Yahoo.
          </p>
          <p>
            Google never acquired Yahoo. In June 2000 Yahoo chose Google as its default web-search provider,
            and Yahoo results carried “Powered by Google.” Google never published its crawl database. The{" "}
            {googleEntries.length} pages in the Google Web Search (2000) index and the Google Directory are a
            curated reconstruction of real sites from around 1998–2000, not Google&apos;s actual index and not
            affiliated with Google.
          </p>
          <p>
            An @ beside a name is a cross-reference, just as it was in the original directory.
          </p>
          <p className="foot-links">
            <a href="#/">Top</a>
            <span aria-hidden="true"> · </span>
            <a href="#/cool">Cool Links</a>
            <span aria-hidden="true"> · </span>
            <a href="#/new">What&apos;s New</a>
            <span aria-hidden="true"> · </span>
            <a href="#/google">Google Directory</a>
          </p>
        </footer>
      </div>
      <div className="sr-only" aria-live="polite">
        {status}
      </div>
    </div>
  );
}
