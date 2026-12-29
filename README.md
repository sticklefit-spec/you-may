# Directory!

A React homage to the Yahoo! Directory of 1994–1999, plus the 2000 moment when Yahoo search results were powered by Google.

This is an unofficial, curated educational index. It is not affiliated with Yahoo or Google, and it is not a dump of either company's original data.

## Historical note

Google never acquired Yahoo. In June 2000 Yahoo chose Google as its default web-search provider, which put "Powered by Google" on Yahoo results beside the hand-built directory. Google never published its crawl database. The Google Web Search (2000) pages in this app are a curated reconstruction of real websites that existed around 1998–2000.

In March 2000 Google launched the Google Directory on Netscape's Open Directory Project (DMOZ). The `#/google` browse view follows that directory's top-level headings.

## Run

```bash
npm install
npm run dev
```

```bash
npm run build
npm run check
```

## Embed the slug

`YahooDirectorySearch` is self-contained. It owns hash routes, so mount one instance per page.

```tsx
import { YahooDirectorySearch } from "./src";

export function App() {
  return <YahooDirectorySearch />;
}
```

Use `variant="embed"` when the component sits inside another layout. Use `source` to pick the default index when the hash does not name one:

```tsx
<YahooDirectorySearch variant="embed" source="both" />
```

`source` may be `"yahoo"`, `"google"`, or `"both"`.

## Shareable routes

- `#/` — the fourteen Yahoo! Directory top categories
- `#/computers-and-internet/software` — a Yahoo category path
- `#/search?q=linux&scope=all&source=yahoo` — search the Yahoo! Directory
- `#/search?q=linux&source=google` — search the reconstructed Google web index
- `#/search?q=linux&source=both` — Yahoo category matches first, then Web Pages marked Powered by Google
- `#/google` — the Google Directory reconstruction
- `#/google/computers/open-source` — a Google Directory category
- `#/similar?id=g-kernel` — pages similar to a reconstructed Google result
- `#/cool` — Cool! links
- `#/new` — What's New
- `#/random?id=gutenberg` — a random listing

Press `/` to focus the search box.
