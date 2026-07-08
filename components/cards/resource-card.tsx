import { ResourceItem } from "@/types";
import { ArrowUpRight } from "lucide-react";

export function ResourceCard({ resource }: { resource: ResourceItem }) {
  return (
    <a
      href={resource.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-surface px-4 py-3 transition-colors hover:border-accent/30 hover:bg-surface-2"
    >
      <div className="min-w-0">
        <h3 className="truncate text-sm text-text group-hover:text-accent">{resource.title}</h3>
        {resource.description && (
          <p className="truncate text-xs text-muted">{resource.description}</p>
        )}
      </div>
      <ArrowUpRight className="h-4 w-4 shrink-0 text-faint transition-colors group-hover:text-accent" />
    </a>
  );
}
