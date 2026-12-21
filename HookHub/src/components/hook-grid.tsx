import type { Hook } from "@/types/hook";
import { HookCard } from "./hook-card";

export function HookGrid({ hooks }: { hooks: Hook[] }) {
  if (hooks.length === 0) {
    return (
      <p className="py-16 text-center text-zinc-600 dark:text-zinc-400">
        No hooks yet
      </p>
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {hooks.map((hook) => (
        <li key={hook.id}>
          <HookCard hook={hook} />
        </li>
      ))}
    </ul>
  );
}
