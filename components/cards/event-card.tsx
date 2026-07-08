import { EventItem } from "@/types";
import { Badge } from "../ui/badge";
import { ArrowUpRight } from "lucide-react";

export function EventCard({ event }: { event: EventItem }) {
  return (
    <a
      href={event.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col gap-3 rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent/30 hover:bg-surface-2"
    >
      <div className="flex items-start justify-between gap-3">
        <p className="font-mono text-[11px] uppercase tracking-widest text-faint">
          {event.provider}
        </p>
        <ArrowUpRight className="h-4 w-4 shrink-0 text-faint transition-colors group-hover:text-accent" />
      </div>
      <h3 className="text-sm font-medium leading-snug text-text">{event.title}</h3>
      {event.description && (
        <p className="text-xs leading-relaxed text-muted">{event.description}</p>
      )}
      <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-2">
        {event.category.slice(0, 3).map((c) => (
          <Badge key={c}>{c}</Badge>
        ))}
      </div>
      <p className="font-mono text-[11px] text-faint">{event.cadence}</p>
    </a>
  );
}
