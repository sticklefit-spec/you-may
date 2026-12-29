import type { RefObject } from "react";
import { pathLabel } from "../data/directory";
import type { CombinedSearchResults } from "../search";
import type { SearchSource } from "../types";
import { Highlight } from "./Highlight";

export type ScopeChoice = "all" | "category";

export function DirectoryHeader({
  draft,
  onDraft,
  onSubmit,
  scopeChoice,
  onScope,
  source,
  onSource,
  categoryLabel,
  inputRef,
  suggestions,
  onSeeAll,
  onRandom,
  quick,
}: {
  draft: string;
  onDraft: (value: string) => void;
  onSubmit: () => void;
  scopeChoice: ScopeChoice;
  onScope: (choice: ScopeChoice) => void;
  source: SearchSource;
  onSource: (source: SearchSource) => void;
  categoryLabel: string | null;
  inputRef: RefObject<HTMLInputElement | null>;
  suggestions: CombinedSearchResults | null;
  onSeeAll: () => void;
  onRandom: () => void;
  quick: "cool" | "new" | "google" | null;
}) {
  const showSuggestions = Boolean(suggestions && draft.trim().length >= 2);
  const yahoo = suggestions?.yahoo ?? null;
  const google = suggestions?.google ?? null;
  const yahooEmpty = !yahoo || (yahoo.totalCategories === 0 && yahoo.totalSites === 0);
  const googleEmpty = !google || google.totalPages === 0;
  const showScope = source !== "google";

  return (
    <header className="yd-header">
      <div className="yd-wrap">
        <div className="brand-row">
          <div className="wordmark">
            <a href="#/">
              Directory<span>!</span>
            </a>
          </div>
          <p className="homage">Unofficial homage to the Yahoo! Directory, 1994–1999, and Yahoo search in 2000</p>
        </div>

        <form
          className="search-form"
          role="search"
          onSubmit={(event) => {
            event.preventDefault();
            onSubmit();
          }}
        >
          <label className="sr-only" htmlFor="directory-search">
            Search the directory
          </label>
          <div className="search-row">
            <input
              ref={inputRef}
              id="directory-search"
              name="q"
              type="search"
              value={draft}
              maxLength={200}
              placeholder={
                source === "google"
                  ? "Search the reconstructed Google index"
                  : source === "both"
                    ? "Search the directory and the web"
                    : "Search the directory"
              }
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="search"
              aria-expanded={showSuggestions}
              aria-controls={showSuggestions ? "directory-suggestions" : undefined}
              onChange={(event) => onDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  onDraft("");
                  inputRef.current?.blur();
                }
              }}
            />
            <button className="search-btn" type="submit">
              Search
            </button>
          </div>

          <fieldset className="scope source-toggle">
            <legend className="sr-only">Search source</legend>
            <label>
              <input
                type="radio"
                name="directory-source"
                checked={source === "yahoo"}
                onChange={() => onSource("yahoo")}
              />
              Yahoo! Directory
            </label>
            <label>
              <input
                type="radio"
                name="directory-source"
                checked={source === "google"}
                onChange={() => onSource("google")}
              />
              Google Web Search (2000)
            </label>
            <label>
              <input
                type="radio"
                name="directory-source"
                checked={source === "both"}
                onChange={() => onSource("both")}
              />
              Both
            </label>
          </fieldset>

          {showScope ? (
            <fieldset className="scope">
              <legend className="sr-only">Search scope</legend>
              <label>
                <input
                  type="radio"
                  name="directory-scope"
                  checked={scopeChoice === "all" || !categoryLabel}
                  onChange={() => onScope("all")}
                />
                Search all of Yahoo! Directory
              </label>
              {categoryLabel ? (
                <label>
                  <input
                    type="radio"
                    name="directory-scope"
                    checked={scopeChoice === "category"}
                    onChange={() => onScope("category")}
                  />
                  Search only in {categoryLabel}
                </label>
              ) : null}
            </fieldset>
          ) : null}

          {showSuggestions && suggestions ? (
            <div className="suggest" id="directory-suggestions" role="region" aria-label="Live search matches">
              {yahoo && yahoo.categories.length > 0 ? (
                <div className="suggest-block">
                  <p className="suggest-label">Yahoo! Category Matches</p>
                  <ul>
                    {yahoo.categories.map((hit) => (
                      <li key={hit.key}>
                        <a href={hit.href}>
                          <Highlight text={hit.namePath.join(" : ")} query={suggestions.query} />
                          {hit.see ? "@" : ""}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {yahoo && yahoo.sites.length > 0 ? (
                <div className="suggest-block">
                  <p className="suggest-label">Yahoo! Site Matches</p>
                  <ul>
                    {yahoo.sites.map((hit) => (
                      <li key={hit.listing.id}>
                        <a href={hit.listing.url} target="_blank" rel="noopener noreferrer">
                          <Highlight text={hit.listing.title} query={suggestions.query} />
                        </a>
                        <span className="suggest-path">{pathLabel(hit.listing.path)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {google && google.pages.length > 0 ? (
                <div className="suggest-block">
                  <p className="suggest-label">
                    {source === "both" ? "Web Pages · Powered by Google" : "Google Web Pages"}
                  </p>
                  <ul>
                    {google.pages.map((hit) => (
                      <li key={hit.entry.id}>
                        <a href={hit.entry.url} target="_blank" rel="noopener noreferrer">
                          <Highlight text={hit.entry.title} query={suggestions.query} />
                        </a>
                        <span className="suggest-path">{hit.entry.url.replace(/^https:\/\//, "")}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {yahooEmpty && googleEmpty ? (
                <p className="suggest-empty">No matches yet. Press Search to see the full results.</p>
              ) : null}
              <button className="suggest-all" type="button" onClick={onSeeAll}>
                See all matches for “{draft.trim()}”
              </button>
            </div>
          ) : null}
        </form>

        <nav className="quick" aria-label="Shortcuts">
          <button type="button" onClick={onRandom}>
            Random Link
          </button>
          <span aria-hidden="true">·</span>
          <a href="#/cool" aria-current={quick === "cool" ? "page" : undefined}>
            Cool Links
          </a>
          <span aria-hidden="true">·</span>
          <a href="#/new" aria-current={quick === "new" ? "page" : undefined}>
            What&apos;s New
          </a>
          <span aria-hidden="true">·</span>
          <a href="#/google" aria-current={quick === "google" ? "page" : undefined}>
            Google Directory
          </a>
          <span className="hint">Press / to search</span>
        </nav>
      </div>
    </header>
  );
}
