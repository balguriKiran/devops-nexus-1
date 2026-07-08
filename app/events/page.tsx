"use client";

import { useMemo, useState } from "react";
import { SectionHeader } from "@/components/section-header";
import { EventCard } from "@/components/cards/event-card";
import { events } from "@/lib/data/events";

const ALL_CATEGORIES = Array.from(new Set(events.flatMap((e) => e.category))).sort();

export default function EventsPage() {
  const [active, setActive] = useState<string | null>(null);

  const filtered = useMemo(
    () => (active ? events.filter((e) => e.category.includes(active)) : events),
    [active]
  );

  return (
    <div>
      <header className="mb-8">
        <p className="font-mono text-[11px] uppercase tracking-widest text-faint">
          devops-nexus / events
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-text">Live &amp; recurring events</h1>
        <p className="mt-2 max-w-xl text-sm text-muted">
          Recurring sessions and communities worth following. These are curated series rather
          than a single live calendar — click through to each provider for exact dates.
        </p>
      </header>

      <div className="mb-6 flex flex-wrap gap-2">
        <button
          onClick={() => setActive(null)}
          className={`rounded-full border px-3 py-1 font-mono text-[11px] transition-colors ${
            active === null
              ? "border-accent/30 bg-accent/10 text-accent"
              : "border-border text-muted hover:text-text"
          }`}
        >
          all
        </button>
        {ALL_CATEGORIES.map((cat) => (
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

      <SectionHeader title={`${filtered.length} event series`} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
}
