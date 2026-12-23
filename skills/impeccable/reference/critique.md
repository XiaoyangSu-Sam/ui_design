<!-- Modified for the ui_design workflow from Impeccable skill v4.10.0 (Paul Bakaus). -->

# UX critique

Resolve the target to a concrete screen, file or URL. Inspect relevant code and rendered behavior when available. Report verifiable issues, impact and remedies for the supported audience, states and devices. A review-only request leaves source, configuration and project metadata unchanged. For ignored findings, respect the project's scoped ignore list unless the user asks to revisit them.

### Evidence

Keep the design judgment independent from detector results. Review visually before comparing automated findings, or use independent agents when useful and permitted. Coordinate access to a single desktop window and restore the original state. For native interfaces use the relevant platform guidance. A web detector cannot evaluate native code. If rendered or automated evidence is missing, finish other checks and describe the limits.

### Assessment A: Design Review

Read relevant source files and visually inspect the live page when browser automation is available. Think like a design director.

Evaluate:
- **Design specificity**: Is the composition, interaction, and visual language grounded in this product, or could an unrelated product use it unchanged? Make this judgment before seeing detector output.
- **Holistic design**: hierarchy, IA, emotional fit, discoverability, composition, typography, color, accessibility, states, copy, and edge cases.
- **Cognitive load**: consult the Cognitive Load Assessment in [critique-rubric.md](critique-rubric.md); report checklist failures and decision points with >4 visible options.
- **Emotional journey**: peak-end rule, emotional valleys, reassurance at high-stakes moments.
- **Heuristics and personas**. For a scored review, use [critique-rubric.md](critique-rubric.md) and identify inapplicable heuristics. Walk relevant users through the primary action and flag concrete friction. Distinguish a simulated walkthrough from observed user testing.

### Assessment B: Detector + Browser Evidence

When applicable, use an authorized, available local detector to complement visual review. See [local setup](routing.md#local-setup) for the launcher.

CLI scan:
```bash
.agents/skills/impeccable/scripts/impeccable detect --json [target]
```

- Pass markup files/directories as `[target]`; do not pass CSS-only files.
- For URLs, skip CLI scan and use browser visualization.
- For very large trees (500+ scannable files), narrow scope or ask.
- Exit code 0 = no findings; 2 = findings. Report an empty result with what was scanned (files, URLs, viewports), never as clean: the detector does not judge layout.
- If the detector entrypoint is missing or fails to load, report deterministic scan unavailable and continue with browser/manual review.

Inspect interactive behavior through permitted browser or app tools. Use a local test instance with appropriate test data. Avoid injection and debugging ports during ordinary review. For a requested and permitted visual overlay use [live.md](live.md), respect CSP, and stop any temporary server started for this task. For an explicitly authorized desktop test session already exposing loopback DevTools, the optional scan uses `impeccable detect --cdp <port> --target <page> --json`. Do not expose remote debugging beyond localhost.

### Generate Combined Critique Report

Prioritize findings by impact, identify the relevant state or control, explain the effect and recommend a specific fix. Reconcile visual and automated evidence, including false positives. State material gaps and apply the user's requested format. The sections below are available for a full scored review.

#### Design Health Score
> *Use Assessment A's scores; the bands are under [Scoring the report](#scoring-the-report) below.*

Present the Nielsen's 10 heuristics scores as a table:

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | ? | [specific finding or "n/a" if solid] |
| 2 | Match System / Real World | ? | |
| 3 | User Control and Freedom | ? | |
| 4 | Consistency and Standards | ? | |
| 5 | Error Prevention | ? | |
| 6 | Recognition Rather Than Recall | ? | |
| 7 | Flexibility and Efficiency | ? | |
| 8 | Aesthetic and Minimalist Design | ? | |
| 9 | Error Recovery | ? | |
| 10 | Help and Documentation | ? | |
| **Total** | | **??/[applicable max]** | **[Rating band]** |

The applicable maximum is 4 times the number of heuristics you actually scored: **/40** when all ten apply, **/32** when two are `n/a`. Never print `/40` over a partial set.

Base scores on the applicable evidence. A 4 requires a strong result.

**Mode applicability**: heuristics 7 (Flexibility and Efficiency) and 10 (Help and Documentation) may be scored `n/a` on Persuade and Experience surfaces (landing pages, campaigns, portfolios, bodies of work), as may any other heuristic that genuinely cannot apply to the surface under review. Write `n/a` in the Score cell with a one-line reason, and renormalize the total to the applicable maximum (e.g. **24/32** when two heuristics are n/a) so the rating band stays proportional. The persisted snapshot must record the applicable maximum and which heuristics were scored n/a.

#### Design Specificity Verdict

**Start here.** Does the result feel authored for this product, or category-interchangeable?

**LLM assessment**: Your unanchored evaluation of design specificity. Cover overall coherence, structural sameness, category-interchangeable choices, and missed opportunities for product character.

**Automated evidence**. When a detector ran, summarize relevant results and false positives. Describe an overlay only if its visibility is verified.

#### Overall Impression
A brief gut reaction: what works, what doesn't, and the single biggest opportunity.

#### What's Working
Identify specific strengths worth preserving.

#### Priority Issues
Order verified issues by user impact. Do not invent findings to fill a quota.

For each issue, tag with **P0-P3 severity** (see [Issue Severity below](#issue-severity-p0p3) for definitions):
- **[P?] What**: Name the problem clearly
- **Why it matters**: How this hurts users or undermines goals
- **Fix**: What to do about it (be concrete)
- **Suggested command**. If useful, choose a relevant command from the [index](routing.md#command-index).

#### Persona Red Flags
> *Use Assessment A's persona red flags; it selected the personas from [critique-rubric.md](critique-rubric.md).*

Select relevant perspectives using the project’s actual audiences where available.

For each selected persona, walk through the primary user action and list specific red flags found:

**Alex (Power User)**: No keyboard shortcuts detected. Form requires 8 clicks for primary action. Forced modal onboarding. High abandonment risk.

**Jordan (First-Timer)**: Icon-only nav in sidebar. Technical jargon in error messages ("404 Not Found"). No visible help. Will abandon at step 2.

Be specific. Name the exact elements and interactions that fail each persona. Don't write generic persona descriptions; write what broke for them.

#### Minor Observations
Quick notes on smaller issues worth addressing.

### Completing the review

Deliver the findings and limitations. When fixes are also requested, continue within scope and verify the affected states. Ask only about unresolved choices that materially change the remedy.

### Optional snapshot and trend

Use only if the user requests saved history or the project explicitly requires it and writes are permitted. Respect any project opt-out. A specific target keeps runs comparable. Resolve the slug using `impeccable critique-storage slug "<path or URL>"`. If it fails, skip storage and trend. Use a task-owned temporary file for the requested report body and omit transient run notes.

Pass score metadata and the report body to the storage helper.
   ```bash
   IMPECCABLE_CRITIQUE_META='{"target":"<user phrasing>","total_score":<n>,"max_score":<n>,"na_heuristics":"<comma-separated numbers, or empty>","p0_count":<n>,"p1_count":<n>}' \
     .agents/skills/impeccable/scripts/impeccable critique-storage write "<resolved target>" <body-file>
   ```
   `max_score` is the applicable maximum from the heuristic table (40 when every heuristic applied), so a later run can tell a renormalized total from a full one. For a local file target, the helper also records an exact content fingerprint so polish can distinguish the assessed bytes from later edits without relying on Git state or timestamps. The helper prints the absolute path it wrote, and sometimes one more line (`Saved to Impeccable: <link>`, `Not saved to Impeccable: <reason>` or `Keep this critique's history: impeccable login`); put that line in the close word for word. Leave that file on disk. Polish closes it; this run does not. `REPORTS OFF:` instead means the project opted out of saved reports: skip the trend read and carry on.

Clean up only the temporary file created by this run. For requested trend comparisons use
   ```bash
   .agents/skills/impeccable/scripts/impeccable critique-storage trend "<resolved target>" 5
   ```
   This returns a JSON array of the last 5 frontmatter entries (including the one you just wrote).

Report the actual saved path, and only the trend supported by these entries.
   Read `max_score` on each trend entry. When every entry shares one maximum, state it once. When they differ, print each score with its own denominator (`24/32 → 30/40`) and note that the runs scored different heuristic sets, so the line is not a like-for-like comparison. Treat a missing `max_score` on an older entry as 40.

   If this is the first run for the slug, the trend is just one score; say so: "First run for this target, no trend yet."

If storage fails, still deliver the findings and disclose the unsaved result.

## Reference Material

Assessment A scores against [critique-rubric.md](critique-rubric.md): the cognitive load checklist, the heuristic scoring guide, and the personas. The report uses the bands and severities below.

### Scoring the report

#### Score Summary

**Total possible**: 40 points (10 heuristics × 4 max)

| Score Range | Rating | What It Means |
|-------------|--------|---------------|
| 36–40 | Excellent | Minor polish only; ship it |
| 28–35 | Good | Address weak areas, solid foundation |
| 20–27 | Acceptable | Significant improvements needed before users are happy |
| 12–19 | Poor | Major UX overhaul required; core experience broken |
| 0–11 | Critical | Redesign needed; unusable in current state |

When heuristics were scored `n/a`, the maximum is lower than 40; read the band off the percentage instead of the raw number (90%+ Excellent, 70%+ Good, 50%+ Acceptable, 30%+ Poor, below that Critical). 24/32 is 75%, so Good.

---

#### Issue Severity (P0–P3)

Tag each individual issue found during scoring with a priority level:

| Priority | Name | Description | Action |
|----------|------|-------------|--------|
| **P0** | Blocking | Prevents task completion entirely | Fix immediately; this is a showstopper |
| **P1** | Major | Causes significant difficulty or confusion | Fix before release |
| **P2** | Minor | Annoyance, but workaround exists | Fix in next pass |
| **P3** | Polish | Nice-to-fix, no real user impact | Fix if time permits |

**Tip**: If you're unsure between two levels, ask: "Would a user contact support about this?" If yes, it's at least P1.
