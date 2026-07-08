import { SectionHeader } from "@/components/section-header";
import { JobCard } from "@/components/cards/job-card";
import { EmptyState } from "@/components/ui/empty-state";
import { getDevOpsJobs } from "@/lib/fetchers/jobs";
import { RefreshButton } from "@/components/refresh-button";

export default async function JobsPage() {
  const jobs = await getDevOpsJobs(60);

  return (
    <div>
      <header className="mb-8 flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-faint">
            devops-nexus / jobs
          </p>
          <h1 className="mt-2 text-2xl font-semibold text-text">Open roles</h1>
          <p className="mt-2 max-w-xl text-sm text-muted">
            Live from the Arbeitnow job board (Europe / remote-heavy), filtered for DevOps, AWS,
            Kubernetes, Terraform and SRE roles. Browse only — no tracker.
          </p>
        </div>
        <RefreshButton />
      </header>

      <SectionHeader title={`${jobs.length} matching roles`} />
      {jobs.length > 0 ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {jobs.map((job, i) => (
            <JobCard key={`${job.url}-${i}`} job={job} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No matching roles came back."
          hint="The Arbeitnow API may be temporarily unreachable, or nothing DevOps-tagged is live right now."
        />
      )}
    </div>
  );
}
