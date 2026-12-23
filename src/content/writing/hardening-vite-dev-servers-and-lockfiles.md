---
title: "Auditing Vite Dev Servers and Transitive Lockfile Alerts"
summary: "How GHSA-p4f5-76q4-ffq7 affected direct, nested, and transitive Vite installs across four JavaScript/TypeScript repositories—and how minimal upgrades fixed each."
category: "Automation"
date: "2026-12-23"
readTime: "3 min read"
repoUrl: "https://github.com/ashishsinghbora/LinkVault/pull/1"
tags: ["Vite", "npm", "Supply Chain", "Dependabot", "CI"]
---

Dependency advisories rarely map cleanly to one line in `package.json`. When addressing **GHSA-p4f5-76q4-ffq7** (`CVE-2026-140097`, a critical remote code execution issue affecting network-exposed Vite dev servers), four repositories exhibited four different dependency shapes:

| Repository | Where Vite lived | Minimal fix |
| :--- | :--- | :--- |
| `LinkVault` | Direct `^6.1.0` locked at `6.4.5` | Bumped to `^6.4.6` (`6.4.6`) |
| `EDA-Agent` | Direct `^5.4.21` (no patched 5.x) | Upgraded to `^6.4.6` (also bumped `esbuild` → `0.25.12`) |
| `Magicloder` | Direct `^5.4.2` **and** nested `vite@8.3.0` under `vitest@4` | Upgraded to `^6.4.6`; npm deduplicated and removed the nested `8.3.0` + `rolldown` |
| `Portfolio` | Transitive only via `@vitejs/plugin-react` / `vitest` (`8.2.2`) | Ran `npm update vite` → `8.4.5` and `rolldown` → `1.5.1` |

## Configuration matters alongside versions

Version bumps fix the flaw, while configuration limits exposure:

- `LinkVault` already pinned `server.host` to `'127.0.0.1'`.
- `EDA-Agent` set `server.host: true` in `ui/vite.config.ts`, meaning its dev server was actively reachable on the local network whenever running.

Checking both the lockfile tree **and** `vite.config.*` prevents assuming a transitive alert is harmless.
