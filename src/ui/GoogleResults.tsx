import { googlePathLabel } from "../data/google2000";
import { cachedUrl, displayUrl, safeHttpUrl } from "../format";
import { similarHash } from "../routing";
import type { GoogleHit } from "../search";
import type { GoogleEntry } from "../types";
import { Highlight } from "./Highlight";

export function GoogleWordmark({ compact = false }: { compact?: boolean }) {
  return (
    <span className={compact ? "g-logo g-logo-compact" : "g-logo"} aria-label="Google">
      <span className="g-b">G</span>
      <span className="g-r">o</span>
      <span className="g-y">o</span>
      <span className="g-b">g</span>
      <span className="g-g">l</span>
      <span className="g-r">e</span>
    </span>
  );
}

export function GoogleResultRow({
  hit,
  query,
}: {
  hit: GoogleHit;
  query: string;
}) {
  return <GoogleResult entry={hit.entry} query={query} />;
}

export function GoogleResult({
  entry,
  query,
}: {
  entry: GoogleEntry;
  query: string;
}) {
  const href = safeHttpUrl(entry.url);
  const cached = href ? cachedUrl(href) : null;

  return (
    <article className="g-result">
      <h3 className="g-title">
        {href ? (
          <a href={href} target="_blank" rel="noopener noreferrer">
            <Highlight text={entry.title} query={query} />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ) : (
          <Highlight text={entry.title} query={query} />
        )}
      </h3>
      <p className="g-snippet">
        <Highlight text={entry.snippet} query={query} />
      </p>
      <p className="g-meta">
        {href ? <span className="g-url">{displayUrl(href)}</span> : null}
        {cached ? (
          <>
            {" - "}
            <a href={cached} target="_blank" rel="noopener noreferrer">
              Cached
            </a>
          </>
        ) : null}
        {" - "}
        <a href={similarHash(entry.id)}>Similar pages</a>
        <span className="g-cat"> · {googlePathLabel(entry.path)}</span>
      </p>
    </article>
  );
}

export function GoogleResultsList({
  pages,
  query,
  total,
}: {
  pages: GoogleHit[];
  query: string;
  total: number;
}) {
  const shown = pages.length;
  return (
    <div className="g-results">
      <p className="g-stats">
        Searched the web for <strong>{query.trim()}</strong>. Results 1 - {shown} of about {total}.
        Search took 0.12 seconds.
      </p>
      {pages.length === 0 ? (
        <p className="empty">No web pages matched. Try a shorter query, or switch back to the Yahoo! Directory.</p>
      ) : (
        pages.map((hit) => <GoogleResultRow key={hit.entry.id} hit={hit} query={query} />)
      )}
      <p className="g-recon">
        These snippets are a curated reconstruction of a 2000-era Google index. Google never published its
        crawl database, and this is not affiliated with Google.
      </p>
    </div>
  );
}
