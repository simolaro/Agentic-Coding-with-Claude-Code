import type { Hook } from "@/types/hook";

export const hooks: Hook[] = [
  {
    id: "block-dangerous-commands",
    name: "block-dangerous-commands",
    category: "Safety & Guardrails",
    description:
      "Blocks dangerous shell commands such as rm -rf ~, fork bombs, curl | sh and force pushes to main.",
    repoUrl: "https://github.com/karanb192/claude-code-hooks",
  },
  {
    id: "protect-secrets",
    name: "protect-secrets",
    category: "Security",
    description:
      "Prevents Claude from reading, modifying or exfiltrating sensitive files.",
    repoUrl: "https://github.com/karanb192/claude-code-hooks",
  },
  {
    id: "format-code",
    name: "format-code",
    category: "Code Quality",
    description:
      "Formats files after Claude edits them: ruff for Python, prettier for JS/TS.",
    repoUrl: "https://github.com/karanb192/claude-code-hooks",
  },
  {
    id: "auto-stage",
    name: "auto-stage",
    category: "Git",
    description:
      "Stages files in git automatically after Claude modifies them.",
    repoUrl: "https://github.com/karanb192/claude-code-hooks",
  },
  {
    id: "session-logger",
    name: "session-logger",
    category: "Monitoring & Logging",
    description: "Writes a Markdown log of every Claude Code session.",
    repoUrl: "https://github.com/karanb192/claude-code-hooks",
  },
  {
    id: "notify-permission",
    name: "notify-permission",
    category: "Notifications",
    description: "Sends a Slack alert when Claude needs your input.",
    repoUrl: "https://github.com/karanb192/claude-code-hooks",
  },
  {
    id: "lasso-claude-hooks",
    name: "Lasso Claude-Hooks",
    category: "Security",
    description:
      "Scans tool outputs for more than 50 prompt-injection patterns.",
    repoUrl: "https://github.com/lasso-security/claude-hooks",
  },
  {
    id: "claude-guardrails",
    name: "claude-guardrails",
    category: "Security",
    description:
      "Deny rules, destructive-command blocking and prompt-injection scanning.",
    repoUrl: "https://github.com/dwarvesf/claude-guardrails",
  },
  {
    id: "claude-code-permissions-hook",
    name: "claude-code-permissions-hook",
    category: "Safety & Guardrails",
    description:
      "Allow and deny rules for tool calls, written in Rust and configured in TOML.",
    repoUrl: "https://github.com/panuhorsmalahti/claude-code-permissions-hook",
  },
  {
    id: "post-compact-reminder",
    name: "post_compact_reminder",
    category: "Context & Memory",
    description:
      "Reminds Claude to re-read AGENTS.md after the context is compacted.",
    repoUrl: "https://github.com/Dicklesworthstone/post_compact_reminder",
  },
  {
    id: "claude-model-router-hook",
    name: "claude-model-router-hook",
    category: "Model Routing",
    description:
      "Switches the model tier automatically based on task complexity.",
    repoUrl: "https://github.com/tzachbon/claude-model-router-hook",
  },
  {
    id: "claude-code-toast",
    name: "claude-code-toast",
    category: "Notifications",
    description:
      "Shows a macOS toast notification when Claude is waiting for input.",
    repoUrl: "https://github.com/eyalzh/claude-code-toast",
  },
];
