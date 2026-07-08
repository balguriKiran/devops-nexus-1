import Link from "next/link";
import { StatusBar } from "@/components/status-bar";
import { SectionHeader } from "@/components/section-header";
import { EventCard } from "@/components/cards/event-card";
import { NewsCard } from "@/components/cards/news-card";
import { VideoCard } from "@/components/cards/video-card";
import { JobCard } from "@/components/cards/job-card";
import { EmptyState } from "@/components/ui/empty-state";
import { events } from "@/lib/data/events";
import { getLatestNews } from "@/lib/fetchers/news";
import { getLatestVideos } from "@/lib/fetchers/videos";
import { getDevOpsJobs } from "@/lib/fetchers/jobs";

export default async function DashboardPage() {
  const [news, videos, jobs] = await Promise.all([
    getLatestNews(6),
    getLatestVideos(6),
    getDevOpsJobs(4),
  ]);

  const featuredEvents = events.slice(0, 4);

  return (
    <div>
      <StatusBar newsCount={news.length} jobsCount={jobs.length} videosCount={videos.length} />

      <header className="mb-10">
        <p className="font-mono text-[11px] uppercase tracking-widest text-faint">
          devops-nexus / dashboard
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-text">Good to see you.</h1>
        <p className="mt-2 max-w-xl text-sm text-muted">
          Events, resources, live news, jobs and video — in one place instead of 15 browser tabs.
        </p>
      </header>

      <section className="mb-12">
        <SectionHeader
          eyebrow="Recurring"
          title="Events worth watching"
          action={
            <Link href="/events" className="font-mono text-[11px] text-muted hover:text-accent">
              view all →
            </Link>
          }
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>

      <section className="mb-12">
        <SectionHeader
          eyebrow="Live feed"
          title="Latest news"
          action={
            <Link href="/news" className="font-mono text-[11px] text-muted hover:text-accent">
              view all →
            </Link>
          }
        />
        {news.length > 0 ? (
          <div className="grid gap-3 lg:grid-cols-2">
            {news.map((item, i) => (
              <NewsCard key={`${item.link}-${i}`} item={item} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No fresh articles fetched yet."
            hint="This loads live from official blogs — needs normal internet access to the source sites."
          />
        )}
      </section>

      <div className="grid gap-12 lg:grid-cols-2">
        <section>
          <SectionHeader
            eyebrow="Latest uploads"
            title="Videos"
            action={
              <Link href="/videos" className="font-mono text-[11px] text-muted hover:text-accent">
                view all →
              </Link>
            }
          />
          {videos.length > 0 ? (
            <div className="grid gap-3">
              {videos.map((video, i) => (
                <VideoCard key={`${video.link}-${i}`} video={video} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="No channels configured yet."
              hint="Add YouTube channel IDs in lib/data/youtube-channels.ts — see README."
            />
          )}
        </section>

        <section>
          <SectionHeader
            eyebrow="Live from Arbeitnow"
            title="Open roles"
            action={
              <Link href="/jobs" className="font-mono text-[11px] text-muted hover:text-accent">
                view all →
              </Link>
            }
          />
          {jobs.length > 0 ? (
            <div className="grid gap-3">
              {jobs.map((job, i) => (
                <JobCard key={`${job.url}-${i}`} job={job} />
              ))}
            </div>
          ) : (
            <EmptyState title="No matching roles right now." hint="Check back later, or browse all jobs." />
          )}
        </section>
      </div>
    </div>
  );
}
