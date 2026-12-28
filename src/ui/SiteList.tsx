import { pathLabel } from "../data/directory";
import { displayUrl, safeHttpUrl } from "../format";
import type { Listing } from "../types";
import { Highlight } from "./Highlight";

export function Badges({ listing, showYear = false }: { listing: Listing; showYear?: boolean }) {
  if (!listing.badges?.length) return null;
  return (
    <span className="badges">
      {listing.badges.includes("cool") ? <span className="badge badge-cool">Cool!</span> : null}
      {listing.badges.includes("new") ? <span className="badge badge-new">New!</span> : null}
      {showYear && listing.year ? <span className="year">{listing.year}</span> : null}
    </span>
  );
}

export function PathCrumbs({ path }: { path: string[] }) {
  return (
    <span className="path-crumbs">
      {path.map((segment, index) => {
        const key = path.slice(0, index + 1).join("/");
        const label = pathLabel(path.slice(0, index + 1)).split(" : ").at(-1) ?? segment;
        return (
          <span key={key}>
            {index > 0 ? <span className="sep"> : </span> : null}
            <a href={`#/${key}`}>{label}</a>
          </span>
        );
      })}
    </span>
  );
}

export function SiteRow({
  listing,
  query = "",
  showYear = false,
}: {
  listing: Listing;
  query?: string;
  showYear?: boolean;
}) {
  const href = safeHttpUrl(listing.url);
  return (
    <li className="site">
      <div className="site-title">
        {href ? (
          <a href={href} target="_blank" rel="noopener noreferrer">
            <Highlight text={listing.title} query={query} />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ) : (
          <Highlight text={listing.title} query={query} />
        )}
        <Badges listing={listing} showYear={showYear} />
      </div>
      <p className="site-desc">
        <Highlight text={listing.description} query={query} />
      </p>
      {href ? (
        <div className="site-url">
          <Highlight text={displayUrl(href)} query={query} />
        </div>
      ) : null}
      <div className="site-cat">
        <PathCrumbs path={listing.path} />
      </div>
    </li>
  );
}

export function SiteList({
  listings,
  query = "",
  showYear = false,
}: {
  listings: Listing[];
  query?: string;
  showYear?: boolean;
}) {
  return (
    <ul className="site-list">
      {listings.map((listing) => (
        <SiteRow key={listing.id} listing={listing} query={query} showYear={showYear} />
      ))}
    </ul>
  );
}
