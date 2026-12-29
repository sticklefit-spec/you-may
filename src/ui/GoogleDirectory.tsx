import {
  getGoogleCategory,
  googleChildCategories,
  googleEntries,
  googleEntriesHere,
  googlePicksFor,
  googleSiteCount,
  googleTopLevel,
  type IndexedGoogleCategory,
} from "../data/google2000";
import { googleHash } from "../routing";
import { GoogleResult, GoogleWordmark } from "./GoogleResults";

export function GoogleDirectoryView({ path }: { path: string[] }) {
  if (path.length === 0) return <GoogleDirectoryHome />;
  const category = getGoogleCategory(path.join("/"));
  if (!category) {
    return (
      <div className="g-dir">
        <GoogleDirectoryCrumbs path={[]} trailing="Not found" />
        <h1>Not in the Google Directory</h1>
        <p className="lede">That category is not in this reconstruction of the 2000 Google Directory.</p>
        <p>
          <a href="#/google">Return to the Google Directory</a>
        </p>
      </div>
    );
  }
  return <GoogleCategoryPage category={category} />;
}

function GoogleDirectoryHome() {
  return (
    <div className="g-dir">
      <GoogleDirectoryCrumbs path={[]} />
      <div className="g-dir-brand">
        <GoogleWordmark />
        <span className="g-dir-label">Directory</span>
      </div>
      <h1>Google Directory</h1>
      <p className="lede">
        Fifteen top headings, following the Open Directory Project layout Google licensed in March 2000.
        Browse {googleEntries.length} reconstructed pages, or search the web index.
      </p>
      <p className="note">
        This is a curated educational reconstruction. Google never published its crawl database. The Google
        Directory itself ranked DMOZ listings with PageRank; the pages below are real sites from around
        1998–2000, not a dump of that directory.
      </p>
      <ul className="dir-grid g-dir-grid">
        {googleTopLevel.map((category) => (
          <li key={category.key} className="cat-block">
            <h2>
              <a href={googleHash(category.slugPath)}>{category.node.name}</a>
              <span className="count">({googleSiteCount(category.key)})</span>
            </h2>
            <p className="home-line">
              <GoogleHomePicks category={category} />
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function GoogleHomePicks({ category }: { category: IndexedGoogleCategory }) {
  const picks = googlePicksFor(category.key);
  const children = googleChildCategories(category);
  const more = children.length > picks.length;
  return (
    <>
      {picks.map((pick, index) => (
        <span key={pick.key}>
          {index > 0 ? ", " : ""}
          <a href={googleHash(pick.slugPath)}>{pick.node.name}</a>
        </span>
      ))}
      {more ? (
        <>
          {", "}
          <a href={googleHash(category.slugPath)}>...</a>
        </>
      ) : null}
    </>
  );
}

function GoogleCategoryPage({ category }: { category: IndexedGoogleCategory }) {
  const children = googleChildCategories(category);
  const here = googleEntriesHere(category.key);
  return (
    <div className="g-dir">
      <GoogleDirectoryCrumbs path={category.slugPath} />
      <h1>{category.node.name}</h1>
      {category.node.description ? <p className="lede">{category.node.description}</p> : null}
      <p className="section-note">
        {googleSiteCount(category.key)} {googleSiteCount(category.key) === 1 ? "page" : "pages"} in this
        category, including subcategories.
      </p>
      {children.length > 0 ? (
        <section className="block">
          <h2>Subcategories</h2>
          <ul className="subcats">
            {children.map((child) => (
              <li key={child.key}>
                <a href={googleHash(child.slugPath)}>{child.node.name}</a>
                <span className="count">({googleSiteCount(child.key)})</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      {here.length > 0 ? (
        <section className="block">
          <h2>Pages</h2>
          {here.map((entry) => (
            <GoogleResult key={entry.id} entry={entry} query="" />
          ))}
        </section>
      ) : null}
    </div>
  );
}

function GoogleDirectoryCrumbs({ path, trailing }: { path: string[]; trailing?: string }) {
  const category = path.length > 0 ? getGoogleCategory(path.join("/")) : undefined;
  const chain = category ? [...category.ancestors, category] : [];
  return (
    <nav className="crumbs" aria-label="Google Directory breadcrumb">
      <a href="#/">Yahoo! Directory</a>
      <span className="sep"> : </span>
      {path.length === 0 && !trailing ? (
        <span aria-current="page">Google Directory</span>
      ) : (
        <a href="#/google">Google Directory</a>
      )}
      {chain.map((item, index) => {
        const last = index === chain.length - 1 && !trailing;
        return (
          <span key={item.key}>
            <span className="sep"> : </span>
            {last ? (
              <span aria-current="page">{item.node.name}</span>
            ) : (
              <a href={googleHash(item.slugPath)}>{item.node.name}</a>
            )}
          </span>
        );
      })}
      {trailing ? (
        <>
          <span className="sep"> : </span>
          <span aria-current="page">{trailing}</span>
        </>
      ) : null}
    </nav>
  );
}
