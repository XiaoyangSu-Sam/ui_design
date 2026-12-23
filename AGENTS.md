# Installing and using the UI design skills

This repository contains four independent [Agent Skills](https://agentskills.io/specification). Follow the user's requested scope and the host's instructions. Read the section relevant to the task. Explaining a workflow or previewing examples requires no installation.

## Install for a user

1. Identify the target agent and whether the user asked for a personal or project install. If they requested installation for this agent without specifying a scope, prefer its personal skill directory. For a project installation resolve the **target project**, which may differ from this checkout. Respect custom roots and check for existing skills of the same names in the host's search paths. Avoid shadowing local customizations.
2. Obtain the public repository `https://github.com/XiaoyangSu-Sam/ui_design` by cloning into a new local folder or extracting its ZIP. Record the revision when available. Check the four entries below, [installer](install.py) and [file list](skills-manifest.txt) before executing code. Do not put credentials in URLs.
3. From the checkout, use Python 3.9+ and run **one** preview command from the table below. If the preview matches the user's requested installation, append `--apply` to that same command. Report conflicts. Do not forcibly replace, delete, merge, or rename existing skills. Do not install the same skills again via a second method.

| Destination | Preview command |
| --- | --- |
| Personal Codex | `python install.py --codex` |
| Personal Claude Code | `python install.py --target "~/.claude/skills"` |
| A host's chosen skills root | `python install.py --target "<absolute path to skills root>"` |

The Codex option uses `$CODEX_HOME/skills` or `~/.codex/skills`. Use the target host's documented directory for other agents. A compatible project path can be `<project>/.agents/skills` or `<project>/.claude/skills`. The installer only handles the named destination. Check for duplicates in other active roots separately.

Exit code 0 means a successful preview or install. Code 3 means conflicting entries were skipped. On preview, you can still apply the missing skills in the same root. On apply, inspect the per-skill results before doing anything further. Codes 1 and 2 indicate an I/O, package or argument error. Only treat a gallery inside the destination as an installed copy.

If no compatible Python is available, use a native skill installer or copy the four complete subdirectories of [skills](skills) into the chosen root, skipping existing entries. For example, Codex's built-in `$skill-installer` accepts repository `XiaoyangSu-Sam/ui_design` with paths `skills/ui-design-decisions`, `skills/ui-design-language`, `skills/frontend-design`, `skills/impeccable`. Pass only missing paths. Keep the reference files, notices, scripts and assets. On POSIX the newly copied `impeccable/scripts/impeccable` launcher should be executable if used.

Installation needs no changes to project instructions, host settings, shell profiles, agent roles, hooks or credentials. Do not start an engine, open a debug port, upload data, register automations or run Live during installation. If files cannot be written, report that and provide a usable local install command. A remote sandbox installation is local to that sandbox.

## Verify and hand off

- Inspect `<root>/<name>/SKILL.md` for each of the four names and verify its frontmatter. Check that the final destination contains `ui-design-language/assets/index.html` and the adjacent `references/lexicon.js` under `ui-design-language`. Resolve paths from the installed copy. Loading the gallery from the source checkout alone cannot verify the install.
- Check the host's skill list when available. Distinguish installed files, discovered skills and actual selection in a new conversation. If the host has yet to refresh, tell the user how to reload or start a new conversation. Do not claim an untested host can auto-select.
- Offer this smoke test in the user's language. “My card moves when I barely touch it. I want it to stretch a little past the end. Show me both effects, no edits.” The intended response separates drag activation from resistance beyond a boundary, opens the gallery at **交互手感** with **防误拖** and **越界回弹**, and leaves the project untouched.
- Report added, identical, conflicting or missing skills, the installation root and an absolute link to the installed gallery. Never expose a machine-specific path in public docs.

## Use the workflow

Select a lead skill by the requested outcome. Reference a companion only when it resolves an open question. Use the host's skill lookup or read the indicated entry directly, resolving its internal links relative to that skill. The root AGENTS.md is a guide for this checkout. Installing skills does not inject it into another project.

| User intent | Lead | Expected result |
| --- | --- | --- |
| Choose first-screen content, action ownership, hierarchy or navigation | [ui-design-decisions](skills/ui-design-decisions/SKILL.md) | Task order, trade-offs, states that affect the decision |
| Interpret informal visual or interaction language, compare examples, pick assets | [ui-design-language](skills/ui-design-language/SKILL.md) | Plain-language distinctions, relevant gallery choices, terms and constraints |
| Create or substantially redesign an interface | [frontend-design](skills/frontend-design/SKILL.md) | A concept or working UI at the requested stage and checks appropriate to it |
| Critique, audit, extract a design system or refine an existing UI | [impeccable](skills/impeccable/SKILL.md) | Prioritized findings or scoped improvements with evidence |

Carry forward the intended task, chosen details, invariants, open decisions and verification cases. A complete request may cover all four responsibilities in one pass. A terminology question can end after a sentence. Skip design work for a mechanical code edit or a non-UI task. Honor explicit skill names, user decisions and review-only boundaries. Avoid repeating a design interview or requiring approval for each skill transition.

For mixed requests, use the same content when comparing visual choices. A user can borrow one texture without adopting a palette or layout. Keep the agreed layout during a styling-only task. Ask a focused question if gesture outcomes would differ materially. A gallery preview cannot tell the agent what the user picked. Accept a pasted **搭配说明**, a screenshot or a named choice. Use the [gallery guide](skills/ui-design-language/references/guide.md) for links and for terminology in Chinese and English.

When implementing, stay within the requested project and stack. Verify affected paths with available tools and distinguish rendered evidence from suggestions. A review alone does not authorize code changes. Check the [optional launcher instructions](skills/impeccable/reference/routing.md#local-setup) before advanced tooling. Use existing local evidence if external downloads are outside scope.

## Maintaining this repository

Keep each skill independently installable. If the file set changes, update `skills-manifest.txt`. After editing gallery illustrations or materials, run `python skills/ui-design-language/scripts/build_downloads.py` and then run it with `--check`. Test installation in a fresh target, rerun it and verify an existing customized skill survives. Preserve upstream licenses and attribution. Use synthetic examples for public screenshots.
