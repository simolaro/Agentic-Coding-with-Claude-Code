# HookHub — MVP Specification

**Status:** Draft v0.1 · **Scope:** MVP (display only)

## 1. Overview

HookHub is a website where developers discover and browse open-source **Claude Code hooks** published in GitHub repositories. The MVP does one thing: show a curated list of hooks in a grid, each with its name, category, description and a link to its repository.

### Background: what a Claude Code hook is

A hook is a user-defined handler that Claude Code runs automatically at a specific point in its lifecycle, called a **hook event**. Common events:

- `PreToolUse`: before a tool call runs. Can block it, e.g. to stop `rm -rf`.
- `PostToolUse`: after a tool call succeeds, e.g. to format a file Claude just edited.
- `Notification`: when Claude Code needs your attention.
- `Stop`: when Claude finishes responding.
- `SessionStart` / `SessionEnd`: when a session begins or ends.

About 35 events are documented in total. A handler is usually a shell command; it can also be an HTTP call, an MCP tool, a model prompt or a subagent. Hooks are configured in Claude Code settings files (`~/.claude/settings.json`, `.claude/settings.json`), in plugins (`hooks/hooks.json`), or in skill and subagent frontmatter. The community shares them as GitHub repositories, which is what HookHub catalogs.

## 2. Goals and non-goals

**Goals (MVP)**
- Display a curated list of hooks on the home page, in a responsive grid.
- For each hook, show its **name**, **category** and **description**, and give a **link to its GitHub repository**.
- Make the list easy to extend: adding a hook means adding one entry to a data file.

**Non-goals (out of the MVP)**
- Search, filtering or sorting controls.
- Hook detail pages.
- Submitting hooks through the site, user accounts, voting or comments.
- A database, a backend API, or live data from the GitHub API (stars, last update).
- Installing hooks from the site.

## 3. Data model

```ts
// src/types/hook.ts
export const HOOK_CATEGORIES = [
  'Security',
  'Safety & Guardrails',
  'Code Quality',
  'Git',
  'Notifications',
  'Monitoring & Logging',
  'Context & Memory',
  'Model Routing',
] as const

export type HookCategory = (typeof HOOK_CATEGORIES)[number]

export interface Hook {
  id: string            // unique, kebab-case slug; used as the React key
  name: string          // display name, as the author names it
  category: HookCategory
  description: string   // one or two sentences, plain text, ≤ 200 characters
  repoUrl: string       // https://github.com/... URL of the repo, or of a folder within it
}
```

Rules:
- `id` values are unique.
- `repoUrl` starts with `https://github.com/`.
- Each hook has exactly one category. The category list is fixed in code; adding a category is a code change.

The categories are based on how the existing community collections group hooks (see Sources). A hook's category describes what it does, not which hook event it uses.

## 4. Data source

Hooks live in a static, typed array in `src/data/hooks.ts`, which exports `hooks: Hook[]`. There is no database and no fetching at runtime. The data is bundled at build time, so the page can be fully prerendered.

### Seed data

Start with these 12 real hooks, taken from public repositories. Check each link and description against its repository before launch.

| Name | Category | Description | Repository |
|---|---|---|---|
| block-dangerous-commands | Safety & Guardrails | Blocks dangerous shell commands such as `rm -rf ~`, fork bombs, `curl \| sh` and force pushes to main. | https://github.com/karanb192/claude-code-hooks |
| protect-secrets | Security | Prevents Claude from reading, modifying or exfiltrating sensitive files. | https://github.com/karanb192/claude-code-hooks |
| format-code | Code Quality | Formats files after Claude edits them: ruff for Python, prettier for JS/TS. | https://github.com/karanb192/claude-code-hooks |
| auto-stage | Git | Stages files in git automatically after Claude modifies them. | https://github.com/karanb192/claude-code-hooks |
| session-logger | Monitoring & Logging | Writes a Markdown log of every Claude Code session. | https://github.com/karanb192/claude-code-hooks |
| notify-permission | Notifications | Sends a Slack alert when Claude needs your input. | https://github.com/karanb192/claude-code-hooks |
| Lasso Claude-Hooks | Security | Scans tool outputs for more than 50 prompt-injection patterns. | https://github.com/lasso-security/claude-hooks |
| claude-guardrails | Security | Deny rules, destructive-command blocking and prompt-injection scanning. | https://github.com/dwarvesf/claude-guardrails |
| claude-code-permissions-hook | Safety & Guardrails | Allow and deny rules for tool calls, written in Rust and configured in TOML. | https://github.com/panuhorsmalahti/claude-code-permissions-hook |
| post_compact_reminder | Context & Memory | Reminds Claude to re-read AGENTS.md after the context is compacted. | https://github.com/Dicklesworthstone/post_compact_reminder |
| claude-model-router-hook | Model Routing | Switches the model tier automatically based on task complexity. | https://github.com/tzachbon/claude-model-router-hook |
| claude-code-toast | Notifications | Shows a macOS toast notification when Claude is waiting for input. | https://github.com/eyalzh/claude-code-toast |

## 5. User interface

### Home page (`/`)

Top to bottom:

1. **Header**: the title "HookHub", a one-line tagline (e.g. "Discover open-source hooks for Claude Code"), and the number of hooks listed ("12 hooks").
2. **Hook grid**: one card per hook, in the order of the data file.
3. **Footer**: a short line linking to the official Claude Code hooks documentation.

### Grid layout

Mobile-first, responsive columns:

| Viewport | Columns |
|---|---|
| < 640px | 1 |
| ≥ 640px (`sm`) | 2 |
| ≥ 1024px (`lg`) | 3 |
| ≥ 1280px (`xl`) | 4 |

Cards in a row have equal height, with a consistent gap between them.

### Hook card

- **Category** as a small badge at the top.
- **Name** as the card heading.
- **Description**, clamped to 3 lines.
- **"View on GitHub"** link, pinned to the bottom of the card. It opens `repoUrl` in a new tab with `rel="noopener noreferrer"`.

States:
- **Empty**: if the list is empty, show the message "No hooks yet" instead of the grid.

### Visual style

- Use Tailwind CSS utilities and the theme tokens in `src/app/globals.css` (`background`, `foreground`).
- Support light and dark mode through `prefers-color-scheme`, as the starter app already does.
- Give the card a subtle hover state: border or shadow change.

## 6. Technical requirements

- **Stack**: the existing HookHub project: Next.js 16 App Router under `src/`, TypeScript (strict), Tailwind CSS v4.
- **Rendering**: the home page and its components are React Server Components. The MVP needs no `'use client'`. The page is fully static and is prerendered at build time.
- **Suggested structure**:
  - `src/types/hook.ts`: `Hook`, `HookCategory`, `HOOK_CATEGORIES`
  - `src/data/hooks.ts`: the hook list
  - `src/components/hook-card.tsx`: a single card
  - `src/components/hook-grid.tsx`: the grid, including the empty state
  - `src/app/page.tsx`: the header, grid and footer
- **Metadata**: replace the starter app's metadata in `src/app/layout.tsx` with title "HookHub" and a matching description.
- Remove the unused starter content (the default page and the unused SVGs in `public/`).

## 7. Accessibility

- Semantic markup: `<header>`, `<main>`, `<footer>`. The grid is a `<ul>` with one `<li>` per card, and each card is an `<article>` with a heading.
- The link text names its hook, at least for screen readers (e.g. "View block-dangerous-commands on GitHub").
- Links show a visible focus style.
- Text and the category badge meet WCAG AA contrast in light and dark mode.

## 8. Acceptance criteria

- [ ] `/` shows every hook in `src/data/hooks.ts` as a card. Each card shows the name, category and description, and has a link to the repository.
- [ ] The grid shows 1, 2, 3 or 4 columns at the breakpoints in section 5.
- [ ] Each "View on GitHub" link opens the right repository in a new tab.
- [ ] The header shows the correct number of hooks.
- [ ] With an empty list, the page shows "No hooks yet".
- [ ] The page is readable in light and dark mode.
- [ ] `npm run build` and `npm run lint` pass with no errors, and the build reports `/` as static.
- [ ] Adding one entry to `src/data/hooks.ts` is enough to make a new card appear.

## 9. After the MVP

Not to be built now; listed so the MVP's design does not rule them out:

- Filter by category, and text search.
- A hook detail page with installation instructions and the hook events it uses.
- An `events` field (e.g. `PreToolUse`) shown on cards.
- GitHub data: stars, last update, license.
- A form to submit new hooks.

## 10. Open questions

- Should one repository that contains several hooks (like `karanb192/claude-code-hooks`) be shown as one card per hook, as in the seed data, or as a single card?
- Should cards link to the hook's own folder inside a repository when one exists, rather than to the repository root?
- Who curates the list, and what does a hook need in order to be listed (license, maintenance, a security review of its scripts)?

## Sources

- [Claude Code hooks reference](https://code.claude.com/docs/en/hooks)
- [Claude Code hooks guide](https://code.claude.com/docs/en/hooks-guide)
- [karanb192/claude-code-hooks](https://github.com/karanb192/claude-code-hooks)
- [ithiria894/awesome-claude-code-hooks](https://github.com/ithiria894/awesome-claude-code-hooks)
- [hesreallyhim/awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code)
