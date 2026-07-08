import { JobItem } from "@/types";
import { timeAgo } from "@/lib/utils";
import { Badge } from "../ui/badge";
import { ArrowUpRight } from "lucide-react";

export function JobCard({ job }: { job: JobItem }) {
  return (
    <a
      href={job.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col gap-3 rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent/30 hover:bg-surface-2"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm font-medium text-text group-hover:text-accent">{job.title}</h3>
          <p className="mt-0.5 text-xs text-muted">{job.company}</p>
        </div>
        <ArrowUpRight className="h-4 w-4 shrink-0 text-faint transition-colors group-hover:text-accent" />
      </div>
      <div className="flex flex-wrap items-center gap-1.5">
        {job.remote && <Badge tone="accent">Remote</Badge>}
        {job.tags.slice(0, 4).map((t) => (
          <Badge key={t}>{t}</Badge>
        ))}
      </div>
      <div className="mt-auto flex items-center justify-between pt-2 font-mono text-[11px] text-faint">
        <span className="truncate">{job.location}</span>
        {job.createdAt && <span className="shrink-0">{timeAgo(job.createdAt)}</span>}
      </div>
    </a>
  );
}
