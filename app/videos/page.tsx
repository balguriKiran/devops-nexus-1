import { SectionHeader } from "@/components/section-header";
import { VideoCard } from "@/components/cards/video-card";
import { EmptyState } from "@/components/ui/empty-state";
import { getLatestVideos } from "@/lib/fetchers/videos";
import { RefreshButton } from "@/components/refresh-button";
import { youtubeChannels } from "@/lib/data/youtube-channels";

export default async function VideosPage() {
  const videos = await getLatestVideos(40);

  return (
    <div>
      <header className="mb-8 flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-faint">
            devops-nexus / videos
          </p>
          <h1 className="mt-2 text-2xl font-semibold text-text">Latest uploads</h1>
          <p className="mt-2 max-w-xl text-sm text-muted">
            Pulled live from {youtubeChannels.length} YouTube channel
            {youtubeChannels.length === 1 ? "" : "s"} via their public RSS feeds — no API key
            needed. Add more in lib/data/youtube-channels.ts.
          </p>
        </div>
        <RefreshButton />
      </header>

      <SectionHeader title={`${videos.length} videos`} />
      {videos.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((video, i) => (
            <VideoCard key={`${video.link}-${i}`} video={video} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No videos fetched yet."
          hint="Add real YouTube channel IDs to lib/data/youtube-channels.ts — see README for how to find them."
        />
      )}
    </div>
  );
}
