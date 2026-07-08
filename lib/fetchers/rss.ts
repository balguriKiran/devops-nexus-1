import { XMLParser } from "fast-xml-parser";

export interface FeedItem {
  title: string;
  link: string;
  pubDate: string | null;
}

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "@_",
});

function toArray<T>(value: T | T[] | undefined | null): T[] {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
}

function extractTitle(node: any): string {
  if (typeof node?.title === "string") return node.title.trim();
  if (typeof node?.title?.["#text"] === "string") return node.title["#text"].trim();
  return "";
}

function extractLink(node: any): string {
  // RSS 2.0: <link>https://example.com</link>
  if (typeof node.link === "string") return node.link;
  // Atom: <link href="..." rel="alternate" /> — can be a single object or array
  const links = toArray(node.link);
  const alternate = links.find((l: any) => !l?.["@_rel"] || l["@_rel"] === "alternate");
  if (alternate?.["@_href"]) return alternate["@_href"];
  if (links[0]?.["@_href"]) return links[0]["@_href"];
  return "";
}

/**
 * Fetches and normalizes an RSS 2.0 or Atom feed. Fails soft — returns an
 * empty array instead of throwing, so one broken feed URL never breaks the
 * page it's rendered on.
 */
export async function fetchFeed(url: string, revalidateSeconds = 900): Promise<FeedItem[]> {
  try {
    const res = await fetch(url, {
      next: { revalidate: revalidateSeconds },
      headers: { "User-Agent": "devops-nexus/1.0 (personal dashboard; +local)" },
    });
    if (!res.ok) return [];

    const xml = await res.text();
    const data = parser.parse(xml);

    const rssItems = data?.rss?.channel?.item;
    if (rssItems) {
      return toArray(rssItems).map((item: any) => ({
        title: extractTitle(item),
        link: extractLink(item),
        pubDate: item.pubDate ?? item["dc:date"] ?? null,
      }));
    }

    const atomEntries = data?.feed?.entry;
    if (atomEntries) {
      return toArray(atomEntries).map((entry: any) => ({
        title: extractTitle(entry),
        link: extractLink(entry),
        pubDate: entry.published ?? entry.updated ?? null,
      }));
    }

    return [];
  } catch {
    return [];
  }
}
