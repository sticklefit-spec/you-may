import {
  childCategories,
  compareTitles,
  getCategory,
  hrefForCategory,
  listings,
  listingsHere,
  picksFor,
  siteCount,
  topLevel,
  type IndexedCategory,
} from "../data/directory";
import type { Listing, SearchSource } from "../types";
import type { CombinedSearchResults, SearchResults } from "../search";
import { buildSearchHash } from "../routing";
import { Crumbs } from "./Crumbs";
import { Highlight } from "./Highlight";
import { Badges, SiteList, SiteRow } from "./SiteList";
import { displayUrl, safeHttpUrl } from "../format";
import { GoogleResultsList, GoogleWordmark } from "./GoogleResults";
import { googleEntries } from "../data/google2000";

export function HomeView() {
  return (
    <>
      <Crumbs path={[]} />
      <h1>Categories</h1>
      <p className="lede">
        Fourteen top headings, filed by hand. Choose a category, or search across {listings.length} sites.
        In 2000 Yahoo added web results from Google; switch the search source, or browse the{" "}
        <a href="#/google">Google Directory</a> reconstruction of {googleEntries.length} pages.
      </p>
      <ul className="dir-grid">
        {topLevel.map((category) => (
          <li key={category.key} className="cat-block">
            <h2>
              <a href={`#/${category.key}`}>{category.node.name}</a>
              <span className="count" title={`${siteCount(category.key)} sites`}>
                ({siteCount(category.key)})
              </span>
            </h2>
            <p className="home-line">
              <HomePicks category={category} />
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}

function HomePicks({ category }: { category: IndexedCategory }) {
  const picks = picksFor(category.key);
  const children = childCategories(category);
  const more = children.length > picks.length;
  return (
    <>
      {picks.map((pick, index) => (
        <span key={pick.key}>
          {index > 0 ? ", " : ""}
          <a href={hrefForCategory(pick)}>
            {pick.node.name}
            {pick.node.see ? "@" : ""}
          </a>
        </span>
      ))}
      {more ? (
        <>
          {", "}
          <a href={`#/${category.key}`}>...</a>
        </>
      ) : null}
    </>
  );
}

export function CategoryView({ path }: { path: string[] }) {
  const category = getCategory(path.join("/"));
  if (!category || category.node.see) {
    return <MissingView />;
  }

  const children = childCategories(category);
  const here = listingsHere(category.key);
  const hasCrossRef = children.some((child) => child.node.see);

  return (
    <>
      <Crumbs path={category.slugPath} />
      <h1>{category.node.name}</h1>
      {category.node.description ? <p className="lede">{category.node.description}</p> : null}
      <p className="section-note">
        {siteCount(category.key)} {siteCount(category.key) === 1 ? "site" : "sites"} in this category,
        including subcategories.
      </p>

      {children.length > 0 ? (
        <section className="block">
          <h2>Subcategories</h2>
          {hasCrossRef ? <p className="note">An @ marks a cross-reference to another category.</p> : null}
          <ul className="subcats">
            {children.map((child) => (
              <li key={child.key}>
                <a href={hrefForCategory(child)}>
                  {child.node.name}
                  {child.node.see ? "@" : ""}
                </a>
                {child.node.see ? null : <span className="count">({siteCount(child.key)})</span>}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {here.length > 0 ? (
        <section className="block">
          <h2>Sites</h2>
          <SiteList listings={here} />
        </section>
      ) : null}
    </>
  );
}

export function SearchView({
  results,
  query,
  source,
}: {
  results: CombinedSearchResults;
  query: string;
  source: SearchSource;
}) {
  if (source === "google") {
    return <GoogleSearchView results={results} query={query} />;
  }
  if (source === "both") {
    return <BothSearchView results={results} query={query} />;
  }
  return <YahooSearchView results={results.yahoo} query={query} />;
}

function YahooSearchView({
  results,
  query,
}: {
  results: SearchResults | null;
  query: string;
}) {
  if (!results) return null;
  const scopeCategory = results.scope === "all" ? null : getCategory(results.scope);
  const scopeLabel = scopeCategory ? scopeCategory.namePath.join(" : ") : "all of Yahoo! Directory";
  const shownSites = results.sites;
  const hidden = Math.max(0, results.totalSites - shownSites.length);

  return (
    <>
      <Crumbs path={[]} trailing="Search" />
      <h1>Search results</h1>
      {!results.scopeValid ? (
        <p className="note">That category is not in the directory, so this search covers all of it.</p>
      ) : null}
      {query.trim() ? (
        <p className="lede">
          Searching {results.scope === "all" ? "all of Yahoo! Directory" : scopeLabel} for “{query.trim()}”.
        </p>
      ) : (
        <p className="lede">Type a word to search category names, site titles, descriptions, and addresses.</p>
      )}

      {query.trim() ? (
        <>
          <section className="block">
            <h2>Yahoo! Category Matches{results.totalCategories ? ` (${results.totalCategories})` : ""}</h2>
            {results.categories.length === 0 ? (
              <p className="empty">No category matches.</p>
            ) : (
              <ul className="cat-matches">
                {results.categories.map((hit) => (
                  <li key={hit.key}>
                    <a href={hit.href}>
                      <Highlight text={hit.namePath.join(" : ")} query={query} />
                      {hit.see ? "@" : ""}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="block">
            <h2>Yahoo! Site Matches{results.totalSites ? ` (${results.totalSites})` : ""}</h2>
            {shownSites.length === 0 ? (
              <p className="empty">No site matches.</p>
            ) : (
              <ol className="site-list numbered">
                {shownSites.map((hit) => (
                  <SiteRow key={hit.listing.id} listing={hit.listing} query={query} />
                ))}
              </ol>
            )}
            {hidden > 0 ? <p className="note">Showing the first {shownSites.length} site matches.</p> : null}
            {results.scope !== "all" && results.totalSites === 0 && results.totalCategories === 0 ? (
              <p>
                <a href={buildSearchHash(query, "all", "yahoo")}>Search all of Yahoo! Directory</a>
              </p>
            ) : null}
          </section>
        </>
      ) : null}
    </>
  );
}

function BothSearchView({
  results,
  query,
}: {
  results: CombinedSearchResults;
  query: string;
}) {
  const yahoo = results.yahoo;
  const google = results.google;
  return (
    <>
      <Crumbs path={[]} trailing="Search" />
      <h1>Search results</h1>
      <p className="lede">
        Yahoo in 2000: directory matches first, then web pages. Google never acquired Yahoo; in June 2000
        Yahoo chose Google as its default search provider.
      </p>
      {query.trim() && yahoo ? (
        <>
          <section className="block">
            <h2>Yahoo! Category Matches{yahoo.totalCategories ? ` (${yahoo.totalCategories})` : ""}</h2>
            {yahoo.categories.length === 0 ? (
              <p className="empty">No category matches.</p>
            ) : (
              <ul className="cat-matches">
                {yahoo.categories.map((hit) => (
                  <li key={hit.key}>
                    <a href={hit.href}>
                      <Highlight text={hit.namePath.join(" : ")} query={query} />
                      {hit.see ? "@" : ""}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </section>
          <section className="block">
            <h2>Yahoo! Site Matches{yahoo.totalSites ? ` (${yahoo.totalSites})` : ""}</h2>
            {yahoo.sites.length === 0 ? (
              <p className="empty">No site matches.</p>
            ) : (
              <ol className="site-list numbered">
                {yahoo.sites.map((hit) => (
                  <SiteRow key={hit.listing.id} listing={hit.listing} query={query} />
                ))}
              </ol>
            )}
          </section>
        </>
      ) : (
        <p className="lede">Type a word to search the directory and the reconstructed web index.</p>
      )}
      {query.trim() && google ? (
        <section className="block web-pages">
          <h2>
            Web Pages
            <span className="powered">
              Powered by <GoogleWordmark compact />
            </span>
          </h2>
          <GoogleResultsList pages={google.pages} query={query} total={google.totalPages} />
        </section>
      ) : null}
    </>
  );
}

function GoogleSearchView({
  results,
  query,
}: {
  results: CombinedSearchResults;
  query: string;
}) {
  const google = results.google;
  return (
    <div className="g-page">
      <div className="g-page-head">
        <a href="#/google" className="g-page-logo">
          <GoogleWordmark />
        </a>
        <p className="g-page-note">
          Reconstructed Google Web Search, circa 2000. Not Google&apos;s actual index.
        </p>
      </div>
      {google && google.categories.length > 0 && query.trim() ? (
        <p className="g-related">
          Related directory categories:{" "}
          {google.categories.slice(0, 5).map((hit, index) => (
            <span key={hit.key}>
              {index > 0 ? " · " : ""}
              <a href={hit.href}>{hit.namePath.join(" : ")}</a>
            </span>
          ))}
        </p>
      ) : null}
      {query.trim() && google ? (
        <GoogleResultsList pages={google.pages} query={query} total={google.totalPages} />
      ) : (
        <p className="lede">Type a word to search the reconstructed 2000 Google index.</p>
      )}
    </div>
  );
}

export function CoolView() {
  const cool = listings
    .filter((listing) => listing.badges?.includes("cool"))
    .slice()
    .sort((a, b) => compareTitles(a.title, b.title));
  return (
    <>
      <Crumbs path={[]} trailing="Cool Links" />
      <h1>Cool Links</h1>
      <p className="lede">
        Sites marked Cool! — useful, delightful, or ahead of their time. {cool.length} in this shelf.
      </p>
      <SiteList listings={cool} />
    </>
  );
}

export function NewView() {
  const fresh = listings
    .filter((listing) => listing.badges?.includes("new"))
    .slice()
    .sort((a, b) => (b.year ?? 0) - (a.year ?? 0) || compareTitles(a.title, b.title));
  return (
    <>
      <Crumbs path={[]} trailing="What's New" />
      <h1>What&apos;s New</h1>
      <p className="lede">
        The directory&apos;s New! shelf: landmarks that arrived on the web in the 1990s. {fresh.length} sites.
      </p>
      <SiteList listings={fresh} showYear />
    </>
  );
}

export function RandomView({
  listing,
  onAnother,
}: {
  listing: Listing | null;
  onAnother: () => void;
}) {
  const href = listing ? safeHttpUrl(listing.url) : null;
  return (
    <>
      <Crumbs path={[]} trailing="Random Link" />
      <h1>Random Link</h1>
      <p className="lede">A site drawn from anywhere in the directory.</p>
      {listing ? (
        <article className="random-card">
          <h2>
            {href ? (
              <a href={href} target="_blank" rel="noopener noreferrer">
                {listing.title}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : (
              listing.title
            )}
            <Badges listing={listing} />
          </h2>
          <p>{listing.description}</p>
          {href ? <p className="site-url">{displayUrl(href)}</p> : null}
          <p className="site-cat">
            Filed under{" "}
            <a href={`#/${listing.path.join("/")}`}>
              {listing.path
                .map((_, index) => {
                  const key = listing.path.slice(0, index + 1).join("/");
                  return getCategory(key)?.node.name ?? key;
                })
                .join(" : ")}
            </a>
          </p>
          <button className="search-btn" type="button" onClick={onAnother}>
            Another random link
          </button>
        </article>
      ) : (
        <p className="empty">That link is no longer in the directory.</p>
      )}
      {!listing ? (
        <button className="search-btn" type="button" onClick={onAnother}>
          Another random link
        </button>
      ) : null}
    </>
  );
}

export function MissingView() {
  return (
    <>
      <Crumbs path={[]} trailing="Not found" />
      <h1>Not in the directory</h1>
      <p className="lede">That category is not in this index.</p>
      <p>
        <a href="#/">Return to Top</a>
      </p>
    </>
  );
}
