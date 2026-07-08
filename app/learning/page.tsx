"use client";

import { useState } from "react";
import { SectionHeader } from "@/components/section-header";
import { learningTopics } from "@/lib/data/learning";
import { ArrowUpRight, ChevronDown } from "lucide-react";

export default function LearningPage() {
  const [openId, setOpenId] = useState<string | null>(learningTopics[0]?.id ?? null);

  return (
    <div>
      <header className="mb-8">
        <p className="font-mono text-[11px] uppercase tracking-widest text-faint">
          devops-nexus / learning
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-text">Learning roadmap</h1>
        <p className="mt-2 max-w-xl text-sm text-muted">
          The core path: Linux → Git → Python → Docker → AWS → Terraform → Kubernetes → Ansible →
          CI/CD → Monitoring. Click a topic for the best docs and practice.
        </p>
      </header>

      <SectionHeader title={`${learningTopics.length} topics`} />
      <div className="space-y-3">
        {learningTopics.map((topic, index) => {
          const isOpen = openId === topic.id;
          return (
            <div
              key={topic.id}
              className="overflow-hidden rounded-2xl border border-border bg-surface"
            >
              <button
                onClick={() => setOpenId(isOpen ? null : topic.id)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs text-faint">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-sm font-medium text-text">{topic.title}</h3>
                    <p className="mt-0.5 text-xs text-muted">{topic.summary}</p>
                  </div>
                </div>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-faint transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div className="grid gap-2 border-t border-border px-5 py-4 sm:grid-cols-2">
                  {topic.resources.map((r) => (
                    <a
                      key={r.url}
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between rounded-xl border border-border bg-surface-2 px-4 py-2.5 text-sm text-text hover:border-accent/30"
                    >
                      {r.label}
                      <ArrowUpRight className="h-3.5 w-3.5 text-faint group-hover:text-accent" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
