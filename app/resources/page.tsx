"use client";

import { useMemo, useState } from "react";
import { SectionHeader } from "@/components/section-header";
import { ResourceCard } from "@/components/cards/resource-card";
import { resources } from "@/lib/data/resources";

const CATEGORIES = Array.from(new Set(resources.map((r) => r.category)));

export default function ResourcesPage() {
  const [active, setActive] = useState<string>(CATEGORIES[0] ?? "");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return resources.filter((r) => {
      const matchesCategory = r.category === active;
      const matchesQuery = query
        ? r.title.toLowerCase().includes(query.toLowerCase())
        : true;
      return matchesCategory && matchesQuery;
    });
  }, [active, query]);

  return (
    <div>
      <header className="mb-8">
        <p className="font-mono text-[11px] uppercase tracking-widest text-faint">
          devops-nexus / resources
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-text">Curated resources</h1>
        <p className="mt-2 max-w-xl text-sm text-muted">
          Hand-picked docs, tools and references. This replaces the bookmarks folder.
        </p>
      </header>

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`rounded-full border px-3 py-1 font-mono text-[11px] transition-colors ${
                active === cat
                  ? "border-accent/30 bg-accent/10 text-accent"
                  : "border-border text-muted hover:text-text"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter..."
          className="w-full rounded-full border border-border bg-surface px-4 py-1.5 text-sm text-text placeholder:text-faint focus:border-accent/40 focus:outline-none sm:w-48"
        />
      </div>

      <SectionHeader title={active} />
      <div className="grid gap-2 sm:grid-cols-2">
        {filtered.map((resource) => (
          <ResourceCard key={resource.id} resource={resource} />
        ))}
      </div>
    </div>
  );
}
