import { HookGrid } from "@/components/hook-grid";
import { hooks } from "@/data/hooks";

export default function Home() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-6 py-12">
      <header className="mb-10">
        <h1 className="text-4xl font-bold tracking-tight">HookHub</h1>
        <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">
          Discover open-source hooks for Claude Code
        </p>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          {hooks.length} {hooks.length === 1 ? "hook" : "hooks"}
        </p>
      </header>
      <main className="flex-1">
        <HookGrid hooks={hooks} />
      </main>
      <footer className="mt-12 border-t border-zinc-200 pt-6 text-sm text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
        New to hooks? Read the{" "}
        <a
          href="https://code.claude.com/docs/en/hooks"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-foreground underline underline-offset-4"
        >
          Claude Code hooks documentation
        </a>
        .
      </footer>
    </div>
  );
}
