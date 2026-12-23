# UI Design · From everyday words to a working interface

[中文](../README.md) · [Agent instructions](../AGENTS.md) · [Download ZIP](https://github.com/XiaoyangSu-Sam/ui_design/archive/refs/heads/main.zip)

> “Don't let the card jump when my finger slips. Give it a little weight when I drag.”

The first request is about the drag threshold. The second could mean reduced movement during a drag or resistance at the boundary. This set of four skills lets you compare the effects before deciding how to implement them.

![The local studio switches surface, palette, type, illustration and icon style on the same trail card](studio.jpg)

## Ask an agent to install

Paste this into a coding agent with access to the machine where you will use it.

```text
Install all four UI skills from https://github.com/XiaoyangSu-Sam/ui_design
for my current agent across projects. Read AGENTS.md first, check the target
skill roots, and install only missing skills. Preserve existing customizations
and project instructions. Do not launch any optional engines. Verify discovery
where possible and link to the installed gallery.
```

For a project-only install, give the agent the target project path and specify that scope. A hosted chat without local file access cannot install on your computer.

### Manual setup

Clone or extract this repository. From its root, use Python 3.9+ with the standard library. Preview first, then install into one chosen destination.

```sh
git clone https://github.com/XiaoyangSu-Sam/ui_design.git
cd ui_design
python install.py --codex
python install.py --codex --apply
```

For a different agent, replace `--codex` in both commands with `--target "~/.claude/skills"` for personal Claude Code or `--target "/path/to/project/.agents/skills"` for a compatible project. You can also copy the four complete directories inside [skills](../skills) into the host's skill root. Keep all supporting files. The installer skips existing entries and reports conflicts. It does not register hooks or start the Impeccable engine.

Check the host's skill list. Reload the skills or open a new session if necessary. Auto-selection depends on the host and prompt. To request a particular skill in Codex, mention it by name, for example `$ui-design-language`. See [Codex skills](https://developers.openai.com/codex/skills/) and [Claude Code skills](https://code.claude.com/docs/en/skills).

## Try one workflow

| Example prompt | Main skill |
| --- | --- |
| “A hiker has a few seconds to choose a route. What belongs above the fold? Plan only.” | [ui-design-decisions](../skills/ui-design-decisions/SKILL.md) prioritizes the destination, direction and any closure that could change the decision. |
| “Like an old travel print, but keep the text clean. Compare two illustration styles.” | [ui-design-language](../skills/ui-design-language/SKILL.md) compares risograph and woodcut on the same content. |
| “Use the first treatment only on the cover. Implement swipe navigation and keep next and previous buttons.” | [frontend-design](../skills/frontend-design/SKILL.md) builds within the existing project, then checks the interactions. |
| “Review only. Can someone miss the closure warning with large type or a narrow screen?” | [impeccable](../skills/impeccable/SKILL.md) reports findings, priorities and gaps in the evidence. |

Ask for only the parts you need. A term lookup can end with one definition. A full implementation can carry decisions forward without repeating the brief.

## Open the gallery without installing

Extract the whole ZIP and open [the local HTML file](../skills/ui-design-language/assets/index.html) in your browser. GitHub displays its source. The interactive examples run offline. The gallery controls are in Chinese, with bilingual design terms.

- **风格试搭** mixes six looks and lets you pin one for comparison with **留作对照**.
- **交互手感** has ten interactive studies. Try **防误拖** for a drag threshold, **越界回弹** for rubber-banding or **旋钮分档** for a continuous versus stepped dial.
- **口语词典** searches 88 bilingual entries. Try “knurling” or “rubber banding”.
- **素材库** exports six illustrations, 32 icons, eight palettes and six surface treatments.

![Continuous and stepped dial demo](dial.jpg)

Use **搭配说明** to select only the traits you want. Copy the result back into your conversation. The gallery does not send the selections to the agent. Drag and dial samples simulate visual motion, not physical resistance.

See [sources, licenses and optional engine behavior](../THIRD_PARTY.md) before using advanced tooling.
