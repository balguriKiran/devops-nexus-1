import { SectionHeader } from "@/components/section-header";
import { NewsCard } from "@/components/cards/news-card";
import { EmptyState } from "@/components/ui/empty-state";
import { getLatestNews, NEWS_SOURCES } from "@/lib/fetchers/news";
import { RefreshButton } from "@/components/refresh-button";

export default async function NewsPage() {
  const news = await getLatestNews(40);

  return (
    <div>
      <header className="mb-8 flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-faint">
            devops-nexus / news
          </p>
          <h1 className="mt-2 text-2xl font-semibold text-text">Latest from official blogs</h1>
          <p className="mt-2 max-w-xl text-sm text-muted">
            Live RSS from {NEWS_SOURCES.length} sources — AWS, Kubernetes, CNCF, HashiCorp, GitHub
            and Docker. Edit lib/fetchers/news.ts to add more.
          </p>
        </div>
        <RefreshButton />
      </header>

      <SectionHeader title={`${news.length} articles`} />
      {news.length > 0 ? (
        <div className="grid gap-3 lg:grid-cols-2">
          {news.map((item, i) => (
            <NewsCard key={`${item.link}-${i}`} item={item} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="Couldn't fetch any feeds right now."
          hint="Check your internet connection, or one of the feed URLs in lib/fetchers/news.ts may need updating."
        />
      )}
    </div>
  );
}
