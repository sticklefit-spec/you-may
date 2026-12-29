import { categoryTree, homePicks } from "./data/categories";
import {
  allCategories,
  childCategories,
  getCategory,
  listings,
  siteCount,
  topLevel,
} from "./data/directory";
import {
  allGoogleCategories,
  getGoogleCategory,
  googleChildCategories,
  googleEntries,
  googleEntryById,
  googleSiteCount,
  googleTopLevel,
  similarGoogleEntries,
} from "./data/google2000";
import { cachedUrl, highlightParts, safeHttpUrl } from "./format";
import { buildSearchHash, parseHash } from "./routing";
import { searchCombined, searchDirectory, searchGoogle } from "./search";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

export function assertDirectory(): string {
  assert(topLevel.length === 14, `Expected 14 top categories, found ${topLevel.length}`);
  assert(categoryTree.length === 14, "Category tree is missing a top-level heading");

  const expected = [
    "Arts & Humanities",
    "Business & Economy",
    "Computers & Internet",
    "Education",
    "Entertainment",
    "Government",
    "Health",
    "News & Media",
    "Recreation & Sports",
    "Reference",
    "Regional",
    "Science",
    "Social Science",
    "Society & Culture",
  ];
  expected.forEach((name, index) => {
    assert(topLevel[index]?.node.name === name, `Top category ${index} should be ${name}`);
  });

  assert(listings.length >= 150, `Need at least 150 listings, found ${listings.length}`);
  assert(listings.length <= 400, `Listing set grew past the curated range: ${listings.length}`);

  for (const listing of listings) {
    assert(safeHttpUrl(listing.url), `Unsafe or invalid URL for ${listing.id}: ${listing.url}`);
    assert(listing.url.startsWith("https://"), `Listing ${listing.id} should use https`);
    assert(listing.description.length >= 24, `Description too short for ${listing.id}`);
    assert(listing.title.length > 1, `Missing title for ${listing.id}`);
  }

  for (const category of allCategories()) {
    if (category.node.see) {
      const target = getCategory(category.node.see);
      assert(target, `Cross-reference ${category.key} points at missing ${category.node.see}`);
      assert(!target.node.see, `Cross-reference ${category.key} points at another cross-reference`);
      assert(siteCount(category.key) === 0, `Cross-reference ${category.key} should not hold listings`);
      continue;
    }
    const children = childCategories(category);
    if (children.length === 0) {
      assert(
        listings.some((listing) => listing.path.join("/") === category.key),
        `Leaf category ${category.key} has no listings`,
      );
    }
  }

  for (const top of topLevel) {
    assert(siteCount(top.key) >= 12, `${top.node.name} has only ${siteCount(top.key)} sites`);
    const picks = homePicks[top.key];
    assert(picks && picks.length >= 3, `${top.node.name} is missing homepage subcategories`);
    for (const relative of picks) {
      assert(getCategory(`${top.key}/${relative}`), `Homepage pick ${top.key}/${relative} is missing`);
    }
  }

  const cool = listings.filter((listing) => listing.badges?.includes("cool"));
  const fresh = listings.filter((listing) => listing.badges?.includes("new"));
  assert(cool.length >= 10, "Cool shelf is too thin");
  assert(fresh.length >= 8, "What's New shelf is too thin");

  const gutenberg = searchDirectory("project gutenberg", "all");
  assert(gutenberg.sites[0]?.listing.id === "gutenberg", "Exact title search should rank Project Gutenberg first");

  const imdb = searchDirectory("internet movie database", "all");
  assert(imdb.sites[0]?.listing.id === "imdb", "Alias search should rank IMDb first");

  const nasa = searchDirectory("nasa", "all");
  assert(nasa.sites[0]?.listing.id === "nasa", "NASA should rank first for nasa");

  const reference = searchDirectory("reference", "all");
  assert(reference.categories[0]?.key === "reference", "Exact category name should rank Reference first");

  const software = searchDirectory("software", "all");
  assert(
    software.categories.some((hit) => hit.key === "computers-and-internet/software"),
    "Software category should appear in category matches",
  );
  assert(
    software.categories[0]?.key === "computers-and-internet/software" ||
      software.categories[0]?.namePath.at(-1) === "Software",
    "Software category should lead category matches",
  );

  const scopedMiss = searchDirectory("irs", "computers-and-internet/software");
  assert(scopedMiss.totalSites === 0, "Scoped search should not leak sites from other categories");

  const scopedHit = searchDirectory("nasa", "science");
  assert(scopedHit.sites.some((hit) => hit.listing.id === "nasa"), "Scoped science search should find NASA");

  const tv = searchDirectory("tv", "all");
  assert(
    tv.categories.some((hit) => hit.namePath.at(-1) === "TV"),
    "Short query tv should match the TV categories",
  );

  const linux = searchDirectory("linux", "all");
  assert(linux.sites[0]?.listing.id === "linux-kernel", "linux should rank the kernel archives first");

  const irsScoped = searchDirectory("irs", "computers-and-internet");
  assert(
    !irsScoped.sites.some((hit) => hit.listing.id === "cern-www"),
    "irs should not match a description just because it appears inside another word",
  );
  assert(irsScoped.totalSites === 0, "irs scoped to Computers & Internet should find no sites");

  const art = searchDirectory("art", "all");
  assert(
    art.categories.some((hit) => hit.key === "arts-and-humanities"),
    "art should still match Arts & Humanities",
  );

  const k12 = searchDirectory("k-12", "all");
  assert(
    k12.categories.some((hit) => hit.key === "education/k-12"),
    "k-12 should match the K-12 category",
  );

  const softwarePage = parseHash("#/computers-and-internet/software");
  assert(
    softwarePage.type === "category" && softwarePage.path.join("/") === "computers-and-internet/software",
    "Category hash should parse",
  );

  const searchHash = buildSearchHash("hello world", "computers-and-internet/software");
  const searchRoute = parseHash(searchHash);
  assert(searchRoute.type === "search", "Search hash should parse");
  if (searchRoute.type === "search") {
    assert(searchRoute.q === "hello world", "Search query should round-trip");
    assert(searchRoute.scope === "computers-and-internet/software", "Search scope should round-trip");
    assert(searchRoute.source === "yahoo", "Default search source should be yahoo");
  }

  const googleSearch = parseHash("#/search?q=linux&source=google");
  assert(googleSearch.type === "search", "Google search hash should parse");
  if (googleSearch.type === "search") {
    assert(googleSearch.q === "linux", "Google search query should parse");
    assert(googleSearch.source === "google", "source=google should select the Google index");
  }

  const bothSearch = parseHash("#/search?q=linux&source=both");
  assert(bothSearch.type === "search" && bothSearch.source === "both", "source=both should parse");

  assert(parseHash("").type === "home", "Empty hash is home");
  assert(parseHash("#/").type === "home", "Root hash is home");
  assert(parseHash("#/cool").type === "cool", "Cool hash should parse");
  assert(parseHash("#/new").type === "new", "New hash should parse");

  const googleHome = parseHash("#/google");
  assert(googleHome.type === "google" && googleHome.path.length === 0, "Google Directory home should parse");
  const googleCat = parseHash("#/google/computers/open-source");
  assert(
    googleCat.type === "google" && googleCat.path.join("/") === "computers/open-source",
    "Google Directory category hash should parse",
  );
  const similarRoute = parseHash("#/similar?id=g-kernel");
  assert(similarRoute.type === "similar" && similarRoute.id === "g-kernel", "Similar pages hash should parse");

  const parts = highlightParts("The Linux Kernel Archives", "linux");
  assert(parts.some((part) => part.match && part.text.toLowerCase() === "linux"), "Highlight should mark linux");

  assert(googleTopLevel.length === 15, `Expected 15 Google Directory headings, found ${googleTopLevel.length}`);
  const googleExpected = [
    "Arts",
    "Business",
    "Computers",
    "Games",
    "Health",
    "Home",
    "Kids and Teens",
    "News",
    "Recreation",
    "Reference",
    "Regional",
    "Science",
    "Shopping",
    "Society",
    "Sports",
  ];
  googleExpected.forEach((name, index) => {
    assert(googleTopLevel[index]?.node.name === name, `Google heading ${index} should be ${name}`);
  });

  assert(googleEntries.length >= 200, `Need at least 200 Google 2000 entries, found ${googleEntries.length}`);

  for (const entry of googleEntries) {
    assert(safeHttpUrl(entry.url), `Unsafe or invalid Google URL for ${entry.id}: ${entry.url}`);
    assert(entry.url.startsWith("https://"), `Google entry ${entry.id} should use https`);
    assert(entry.snippet.length >= 24, `Snippet too short for ${entry.id}`);
    assert(entry.title.length > 1, `Missing title for ${entry.id}`);
    assert(getGoogleCategory(entry.path.join("/")), `Google entry ${entry.id} has unknown category`);
  }

  for (const category of allGoogleCategories()) {
    const children = googleChildCategories(category);
    if (children.length === 0) {
      assert(
        googleEntries.some((entry) => entry.path.join("/") === category.key),
        `Google leaf ${category.key} has no pages`,
      );
    }
  }

  for (const top of googleTopLevel) {
    assert(googleSiteCount(top.key) >= 8, `${top.node.name} has only ${googleSiteCount(top.key)} Google pages`);
  }

  const googleLinux = searchGoogle("linux");
  assert(googleLinux.pages.length > 0, "Google search for linux should find pages");
  assert(
    googleLinux.pages.some((hit) => hit.entry.id === "g-kernel" || hit.entry.id === "g-linux-org"),
    "Google linux search should find Linux kernel or Linux.org",
  );

  const both = searchCombined("linux", "all", "both");
  assert(both.yahoo && both.yahoo.totalSites > 0, "Both search should include Yahoo site matches");
  assert(both.google && both.google.totalPages > 0, "Both search should include Google web pages");

  const cached = cachedUrl("https://www.kernel.org");
  assert(cached === "https://web.archive.org/web/2000/https://www.kernel.org/", "Cached link should use the 2000 Wayback Machine");

  const kernel = googleEntryById("g-kernel");
  assert(kernel, "Linux kernel Google entry should exist");
  const similar = similarGoogleEntries(kernel, 8);
  assert(similar.length >= 3, "Similar pages should return sibling Linux pages");
  assert(
    similar.every((entry) => entry.id !== "g-kernel"),
    "Similar pages should not include the original page",
  );

  const counts = topLevel
    .map((category) => `${category.node.name}: ${siteCount(category.key)}`)
    .join("; ");

  return `OK ${listings.length} listings, ${cool.length} cool, ${fresh.length} new, ${googleEntries.length} Google 2000 pages. ${counts}`;
}
