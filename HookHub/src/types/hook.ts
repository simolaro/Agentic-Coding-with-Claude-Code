export const HOOK_CATEGORIES = [
  "Security",
  "Safety & Guardrails",
  "Code Quality",
  "Git",
  "Notifications",
  "Monitoring & Logging",
  "Context & Memory",
  "Model Routing",
] as const;

export type HookCategory = (typeof HOOK_CATEGORIES)[number];

export interface Hook {
  /** Unique kebab-case slug, used as the React key. */
  id: string;
  /** Display name, as the author names it. */
  name: string;
  category: HookCategory;
  /** One or two sentences, plain text, at most 200 characters. */
  description: string;
  /** https://github.com/... URL of the repository, or of a folder within it. */
  repoUrl: string;
}
