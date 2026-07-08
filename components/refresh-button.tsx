"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { RotateCw } from "lucide-react";

export function RefreshButton() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <button
      onClick={() => startTransition(() => router.refresh())}
      disabled={isPending}
      className="flex shrink-0 items-center gap-1.5 rounded-full border border-border px-2.5 py-1 font-mono text-[11px] text-muted transition-colors hover:border-accent/30 hover:text-accent disabled:opacity-50"
    >
      <RotateCw className={cnSpin(isPending)} />
      {isPending ? "refreshing" : "refresh"}
    </button>
  );
}

function cnSpin(spinning: boolean) {
  return `h-3 w-3 ${spinning ? "animate-spin" : ""}`;
}
