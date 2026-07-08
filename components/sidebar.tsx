"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CalendarDays,
  BookOpen,
  Newspaper,
  Briefcase,
  Bookmark,
  Video,
  Terminal,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/events", label: "Events", icon: CalendarDays },
  { href: "/learning", label: "Learning", icon: BookOpen },
  { href: "/resources", label: "Resources", icon: Bookmark },
  { href: "/news", label: "News", icon: Newspaper },
  { href: "/jobs", label: "Jobs", icon: Briefcase },
  { href: "/videos", label: "Videos", icon: Video },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-20 hidden w-60 flex-col border-r border-border bg-surface/60 backdrop-blur-xl md:flex">
      <div className="flex items-center gap-2 px-5 py-6">
        <Terminal className="h-5 w-5 text-accent" strokeWidth={2} />
        <div>
          <p className="text-sm font-semibold leading-none text-text">DevOps Nexus</p>
          <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-faint">
            personal build
          </p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors",
                active
                  ? "bg-accent/10 text-accent"
                  : "text-muted hover:bg-surface-2 hover:text-text"
              )}
            >
              <Icon className="h-4 w-4" strokeWidth={2} />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="px-5 py-5">
        <p className="font-mono text-[10px] leading-relaxed text-faint">
          Edit lib/data/*.ts to curate your own resources, events and roadmap.
        </p>
      </div>
    </aside>
  );
}
