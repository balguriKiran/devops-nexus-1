import { JobItem } from "@/types";

// Free, no-auth, CORS-enabled job board API (Europe/remote-heavy).
// https://www.arbeitnow.com/api/job-board-api
const JOBS_API_URL = "https://www.arbeitnow.com/api/job-board-api";

const RELEVANT_TAGS = [
  "devops",
  "aws",
  "kubernetes",
  "terraform",
  "docker",
  "sre",
  "site reliability",
  "cloud",
  "platform engineer",
  "infrastructure",
  "linux",
  "ansible",
  "ci/cd",
  "cicd",
  "jenkins",
];

function isRelevant(job: Record<string, unknown>): boolean {
  const tags = Array.isArray(job.tags) ? (job.tags as string[]) : [];
  const jobTypes = Array.isArray(job.job_types) ? (job.job_types as string[]) : [];
  const haystack = [job.title, ...tags, ...jobTypes].join(" ").toLowerCase();
  return RELEVANT_TAGS.some((tag) => haystack.includes(tag));
}

export async function getDevOpsJobs(limit = 30): Promise<JobItem[]> {
  try {
    const res = await fetch(JOBS_API_URL, {
      next: { revalidate: 1800 },
      headers: { "User-Agent": "devops-nexus/1.0 (personal dashboard; +local)" },
    });
    if (!res.ok) return [];

    const data = await res.json();
    const jobs: Record<string, unknown>[] = Array.isArray(data?.data) ? data.data : [];

    return jobs
      .filter(isRelevant)
      .slice(0, limit)
      .map((job) => ({
        title: (job.title as string) ?? "Untitled role",
        company: (job.company_name as string) ?? "Unknown company",
        url: (job.url as string) ?? "#",
        location:
          (job.location as string) || (job.remote ? "Remote" : "Not specified"),
        remote: Boolean(job.remote),
        tags: Array.isArray(job.tags) ? (job.tags as string[]).slice(0, 5) : [],
        createdAt: typeof job.created_at === "number" ? job.created_at : null,
      }));
  } catch {
    return [];
  }
}
