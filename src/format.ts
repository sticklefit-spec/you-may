const SAFE_PROTOCOLS = new Set(["http:", "https:"]);

export function safeHttpUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (!SAFE_PROTOCOLS.has(parsed.protocol)) return null;
    if (parsed.username || parsed.password) return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

export function displayUrl(url: string): string {
  try {
    const parsed = new URL(url);
    const path = parsed.pathname === "/" ? "" : parsed.pathname.replace(/\/$/, "");
    return `${parsed.host}${path}`;
  } catch {
    return url;
  }
}

/** Wayback Machine snapshot from 2000, used as the Cached link on reconstructed Google results. */
export function cachedUrl(url: string): string | null {
  const safe = safeHttpUrl(url);
  if (!safe) return null;
  return `https://web.archive.org/web/2000/${safe}`;
}

export type HighlightPart = {
  text: string;
  match: boolean;
};

export function highlightParts(text: string, query: string): HighlightPart[] {
  const tokens = query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter((token) => token.length > 0);
  if (tokens.length === 0) return [{ text, match: false }];

  const lower = text.toLowerCase();
  const needles = [query.trim().toLowerCase(), ...tokens].filter(
    (value, index, all) => value.length > 0 && all.indexOf(value) === index,
  );
  needles.sort((a, b) => b.length - a.length);

  const ranges: Array<[number, number]> = [];
  for (const needle of needles) {
    let from = 0;
    while (from < lower.length) {
      const at = lower.indexOf(needle, from);
      if (at < 0) break;
      const end = at + needle.length;
      const overlaps = ranges.some(([start, stop]) => at < stop && end > start);
      if (!overlaps) ranges.push([at, end]);
      from = at + Math.max(needle.length, 1);
    }
  }

  ranges.sort((a, b) => a[0] - b[0]);
  const parts: HighlightPart[] = [];
  let cursor = 0;
  for (const [start, end] of ranges) {
    if (start > cursor) parts.push({ text: text.slice(cursor, start), match: false });
    parts.push({ text: text.slice(start, end), match: true });
    cursor = end;
  }
  if (cursor < text.length) parts.push({ text: text.slice(cursor), match: false });
  return parts.length > 0 ? parts : [{ text, match: false }];
}
