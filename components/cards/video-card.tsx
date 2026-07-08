import { VideoItem } from "@/types";
import { timeAgo } from "@/lib/utils";
import { PlayCircle } from "lucide-react";

export function VideoCard({ video }: { video: VideoItem }) {
  return (
    <a
      href={video.link}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col gap-3 rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent/30 hover:bg-surface-2"
    >
      <div className="flex items-center justify-between gap-3">
        <p className="font-mono text-[11px] uppercase tracking-widest text-faint">
          {video.channel}
        </p>
        <PlayCircle className="h-4 w-4 shrink-0 text-faint transition-colors group-hover:text-accent" />
      </div>
      <h3 className="text-sm font-medium leading-snug text-text group-hover:text-accent">
        {video.title}
      </h3>
      {video.publishedAt && (
        <p className="mt-auto font-mono text-[11px] text-faint">{timeAgo(video.publishedAt)}</p>
      )}
    </a>
  );
}
