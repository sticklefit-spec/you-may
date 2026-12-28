import type { RefObject } from "react";
import { pathLabel } from "../data/directory";
import type { SearchResults } from "../search";
import { Highlight } from "./Highlight";

export type ScopeChoice = "all" | "category";

export function DirectoryHeader({
  draft,
  onDraft,
  onSubmit,
  scopeChoice,
  onScope,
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
  categoryLabel: string | null;
  inputRef: RefObject<HTMLInputElement | null>;
  suggestions: SearchResults | null;
  onSeeAll: () => void;
  onRandom: () => void;
  quick: "cool" | "new" | null;
}) {
  const showSuggestions = Boolean(suggestions && draft.trim().length >= 2);

  return (
    <header className="yd-header">
      <div className="yd-wrap">
        <div className="brand-row">
          <div className="wordmark">
            <a href="#/">
              Directory<span>!</span>
            </a>
          </div>
          <p className="homage">Unofficial homage to the Yahoo! Directory, 1994–1999</p>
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
              placeholder="Search the directory"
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

          {showSuggestions && suggestions ? (
            <div className="suggest" id="directory-suggestions" role="region" aria-label="Live search matches">
              {suggestions.categories.length > 0 ? (
                <div className="suggest-block">
                  <p className="suggest-label">Yahoo! Category Matches</p>
                  <ul>
                    {suggestions.categories.map((hit) => (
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
              {suggestions.sites.length > 0 ? (
                <div className="suggest-block">
                  <p className="suggest-label">Yahoo! Site Matches</p>
                  <ul>
                    {suggestions.sites.map((hit) => (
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
              {suggestions.totalCategories === 0 && suggestions.totalSites === 0 ? (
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
          <span className="hint">Press / to search</span>
        </nav>
      </div>
    </header>
  );
}
