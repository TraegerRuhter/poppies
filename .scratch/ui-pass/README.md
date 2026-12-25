# UI/UX pass, 24–25 Dec 2026: where it stands

The 16-item plan (research-backed, run as parallel helper agents, each in its
own git worktree under `.claude/worktrees/`, which git ignores). The usage limit
stopped four helpers partway through.

| # | Workstream | State |
|---|---|---|
| 11–12 | Design system (tokens, contrast, `docs/design-system.md`, focus/motion/print polish) | **Done, merged** |
| 6 | Enquiry form on phones (+ wording moved to `src/content/enquiry.yaml`) | **Done, merged** |
| 7, 15 | Design critique + six persona walkthroughs | **Report done**: `critique-report.md`. Fixes not started |
| 1–4 | Tooling: `pnpm shots`, axe e2e, visual baselines, `ui-review` skill | Stopped partway. WIP committed on local branch `worktree-agent-aa23e5e85c688093a` |
| 8–10 | Homepage first-screen directions, sticky Enquire, reviews, gallery | Stopped partway. WIP on `worktree-agent-a2e706d894f100982` |
| 5, 16 | Lighthouse/SEO, share images | Stopped partway. WIP on `worktree-agent-a157de9977149b06e` |
| 13–14 | Owner tools on phones (desk, mock-up, plan page) | Stopped partway. WIP on `worktree-agent-a26ad0a97a3b933ae` |

The WIP branches are **local only** (not pushed) and are unchecked: they may
not build. If the container is reclaimed, they're lost and those workstreams
restart from the plan.

## To resume
1. For each unfinished workstream, finish it in its worktree: run `pnpm test`,
   `pnpm check`, `pnpm build`, and look at screenshots. Then merge its branch
   into `claude/setup-matt-pocock-skill-9l6e61`, resolving style conflicts in
   favour of the design tokens.
2. Fix the critique's top findings.
3. Regenerate visual baselines, update the live desk, mock-up and plan pages,
   make the owner-facing page for the three homepage directions, and open a PR.

## Owner decisions raised so far
- Reply promise on the form: "We'll reply by email within a day, usually much sooner".
- Possible form cuts: merge "Colours" into "Roughly how big?"; drop "How did you hear about us?" or move it last.
- From the deep review: Pavilion $3,000 vs $3,500; Headland teardown included or +$120; The Cloud on Celebrations too?
