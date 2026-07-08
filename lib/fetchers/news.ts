import { fetchFeed } from "./rss";
import { NewsItem } from "@/types";

// Official blog feeds. These are checked against known-good RSS URLs, but
// platforms occasionally move their feed paths — if a source stops showing
// items, verify its feed URL still resolves and update it here.
export const NEWS_SOURCES: { name: string; url: string }[] = [
  { name: "AWS News Blog", url: "https://aws.amazon.com/blogs/aws/feed/" },
  { name: "AWS Containers Blog", url: "https://aws.amazon.com/blogs/containers/feed/" },
  { name: "AWS Architecture Blog", url: "https://aws.amazon.com/blogs/architecture/feed/" },
  { name: "Kubernetes Blog", url: "https://kubernetes.io/feed.xml" },
  { name: "CNCF Blog", url: "https://www.cncf.io/feed/" },
  { name: "HashiCorp Blog", url: "https://www.hashicorp.com/feed.xml" },
  { name: "GitHub Blog", url: "https://github.blog/feed/" },
  { name: "Docker Blog", url: "https://www.docker.com/blog/feed/" },
];

export async function getLatestNews(limit = 30): Promise<NewsItem[]> {
  const results = await Promise.all(
    NEWS_SOURCES.map(async (source) => {
      const items = await fetchFeed(source.url);
      return items.slice(0, 8).map((item) => ({
        title: item.title,
        link: item.link,
        pubDate: item.pubDate,
        source: source.name,
      }));
    })
  );

  return results
    .flat()
    .filter((item) => item.title && item.link)
    .sort((a, b) => {
      const aTime = a.pubDate ? new Date(a.pubDate).getTime() : 0;
      const bTime = b.pubDate ? new Date(b.pubDate).getTime() : 0;
      return bTime - aTime;
    })
    .slice(0, limit);
}
