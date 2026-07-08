import { NewsItem } from "@/types";
import { timeAgo } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

export function NewsCard({ item }: { item: NewsItem }) {
  return (
    <a
      href={item.link}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-start justify-between gap-4 rounded-2xl border border-border bg-surface px-5 py-4 transition-colors hover:border-accent/30 hover:bg-surface-2"
    >
      <div className="min-w-0">
        <p className="font-mono text-[11px] uppercase tracking-widest text-faint">
          {item.source}
        </p>
        <h3 className="mt-1 line-clamp-2 text-sm font-medium text-text group-hover:text-accent">
          {item.title}
        </h3>
      </div>
      <div className="flex shrink-0 items-center gap-2 pt-4">
        {item.pubDate && (
          <span className="font-mono text-[11px] text-faint">{timeAgo(item.pubDate)}</span>
        )}
        <ArrowUpRight className="h-4 w-4 text-faint transition-colors group-hover:text-accent" />
      </div>
    </a>
  );
}
