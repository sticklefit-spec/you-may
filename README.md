# Directory!

A React homage to the Yahoo! Directory of 1994–1999, the hand-built index of the web from before Yahoo partnered with a search engine in 2000.

This is an unofficial, curated educational index. It is not affiliated with Yahoo, and it is not a dump of the original directory.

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

Use `variant="embed"` when the component sits inside another layout:

```tsx
<YahooDirectorySearch variant="embed" />
```

## Shareable routes

- `#/` — the fourteen top categories
- `#/computers-and-internet/software` — a category path
- `#/search?q=linux&scope=all` — search the whole directory
- `#/search?q=linux&scope=computers-and-internet` — search only inside a category
- `#/cool` — Cool! links
- `#/new` — What's New
- `#/random?id=gutenberg` — a random listing

Press `/` to focus the search box.
