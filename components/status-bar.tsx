import { RefreshButton } from "./refresh-button";

export function StatusBar({
  newsCount,
  jobsCount,
  videosCount,
}: {
  newsCount: number;
  jobsCount: number;
  videosCount: number;
}) {
  return (
    <div className="sticky top-0 z-10 -mx-6 mb-8 border-b border-border bg-bg/80 px-6 py-3 backdrop-blur-xl md:-mx-10 md:px-10">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[12px] text-muted">
        <span className="flex items-center gap-1.5">
          <span className="text-accent">●</span>
          devops-nexus
        </span>
        <span className="text-faint">·</span>
        <span>{newsCount} fresh articles</span>
        <span className="text-faint">·</span>
        <span>{jobsCount} open roles</span>
        <span className="text-faint">·</span>
        <span>{videosCount} new videos</span>
        <span className="ml-auto">
          <RefreshButton />
        </span>
      </div>
    </div>
  );
}
