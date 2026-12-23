<!-- Modified for the ui_design workflow from Impeccable skill v4.10.0 (Paul Bakaus). -->

# New visual work

Use this guide for a new surface or a replacement visual identity requested through Impeccable. PRODUCT.md can hold product facts, DESIGN.md visual decisions and a surface brief local strategy. Use available project evidence when these are absent. Use [init](init.md) only when a product record is in scope.

For a chosen comp’s region map, see [region-map.md](region-map.md) for the command sequence and schema.

## 1. Decide what is already true

Look for relevant design documents, representative code, tokens, components and assets.

- **Redesign:** preserve product truth, content, function, constraints, and explicit brand commitments; replace the old visual world rather than polishing it. The old look is evidence of what the subject is, not authority over what it becomes.
- **Established world:** inherit the existing visual system even if there is no DESIGN.md.
- **Incomplete brand:** preserve confirmed assets and recognizable traits, then expand the system with the user for this surface.
- **Seeded world:** when DESIGN.md names a `world:` and the source is still a starter template, honor the approved seed and its provenance. Use available reference art in scope.
- **No visual authority:** derive a visual direction from the intended audience and job.

A section, component, feature, or state inside an established surface inherits that surface. Never turn a local addition into a new identity exercise.

## 2. Ask what will change the work

Resolve questions that materially change the design from the request and project evidence first. Ask for a decision if needed. Keep moving on independent work.

- **Persuade:** who must act, what they should believe, which real proof, content, or assets earn that belief.
- **Operate:** the task, information, important states, frequency, constraints.
- **Read:** the reader's question, source material, structure, wayfinding.
- **Experience:** what leads, how exploration unfolds, which interaction or transition matters.

Preserve the user's explicit direction, brand, constraints, approved interactions and scope. For work tools and reading surfaces consult [operate.md](operate.md) when extra detail is useful.

## 3. Choose the right amount of invention

### Extend an existing surface

Inherit its world and composition. Resolve only the new purpose, content, hierarchy, states, interaction, and how the addition joins the surrounding experience. No concept tournament, and no DESIGN.md change unless the user approves a durable system change.

### Create a whole surface inside an established world

Use the existing system. Compare structures when the task leaves material choices open. A named direction or a small addition can go straight to implementation. For explicitly requested concept exploration, [new-work-world.md](new-work-world.md) includes the optional concept tool.

### Create or replace the visual world

Use [new-work-world.md](new-work-world.md). Honor the requested implementation method. An approved mockup can be used directly. Use [visualize.md](visualize.md) when mockups are part of the deliverable or the selected workflow. Do not treat the availability of an image tool as a request for generated alternatives.

## 4. Commit the world

Select palette and contrast for the product's real usage conditions. Let the audience, brand and content guide the balance between restrained neutrals, a dominant color, and a broader palette.

Choose typography that fits the audience, script coverage, density and project licensing. Product screens and long documents often benefit from familiar UI typefaces. Honor approved display lettering and use available assets.

Check that the typography, layout and palette serve this product, its content and the requested experience. Reuse established patterns where familiarity matters.

## 5. Record decisions within the requested scope

For a planning-only request, return the brief via [shape.md](shape.md). For implementation, keep the rationale in context unless documentation or the selected workflow requires a saved brief.

For an authorized surface brief, record the product-specific idea (THESIS), palette and components (OWN-WORLD), visitor journey (STORY), focal layout and primary action (FIRST VIEWPORT), chosen structure and any actual seed reference (FORM), and completion criteria (FINISH). When a tool provided a seed, retain only the `seed:` reference and never the private key. Do not invent a reference or an approval.

Never copy the direction contract into implementation source or any browser-delivered artifact. This includes HTML or framework comments, hidden DOM, `<template>` elements, `data-*` attributes, rendered JSX or TSX output, serialized props or state, React Server Component payloads, client bundles, metadata or JSON-LD, accessibility-only text, and files served beside the artifact. A compiler or optimizer removing development metadata is not a safety boundary. Reviewers and documenters receive the contract from the surface brief.

For an authorized saved brief, inspect existing notes before merging. When using the local helper, the commands are

`.agents/skills/impeccable/scripts/impeccable surface-brief read <primary-target>`

`.agents/skills/impeccable/scripts/impeccable surface-brief write <primary-target> <body-file> [related-target ...]`

Check that the saved brief preserves scope, choices, evidence and unresolved decisions. Update DESIGN.md from the delivered interface only when that work was requested.

## 6. Build the selected design

Build the selected direction using the project's components, behaviors and content. Retain the approved interaction model and native conventions.

### Comp-led: the comp is a measured contract

For an approved mockup, follow its hierarchy and interaction intent in accessible, functional code. Consult [new-work-comp.md](new-work-comp.md) for measured reproduction and the optional stateful Impeccable workflow.

### Both paths

- **The first viewport is a thesis, not a header.** Demonstrate the mechanism immediately, at the scale the form has in life; do not trap the concept inside a standard hero or card shell. The memory test: if someone left after one viewport, what would they describe an hour later? If the honest answer is a mood, the concept has not committed yet.
- **Prove, don't claim.** Show the subject doing its job: the interface at work, the mechanism dramatized, specifics a competitor could not copy-paste. Demonstration data is design material: author it at full fidelity and label it synthetic; claims stay uninventable.
- **Author the assets; never substitute chrome.** Great surfaces live on carefully made content: names, entries, copy, covers, thumbnails, textures. In greenfield work every blank the ask round left open is yours to author at production fidelity; content is authorable, claims are labelable, no section is omittable. Gradients, glass, generic icon tiles, and many-vertex `clip-path` polygons where an authored asset belongs are the gap wearing chrome; the detector flags the last two.
- **Draw a print material in its own technique.** On a code-led build, a world whose illustration is engraved, etched, or pen-and-ink is drawn as line: strokes carry the form, hatching (SVG patterns clipped to each shape) carries the tone, and colour sits inside the lines as a translucent wash. Flat fills under a thin outline read as clip-art, which the finish reviewer sends back for a rebuild. Use the world's own assets or one drawn subject per plate; never write a drawing engine.
- **Build the form's web leverage.** When the chosen world names a technique (canvas, WebGL, view transitions, generative motion), build the technique itself, not a static imitation of it.
- **Pace the scroll like a studio.** Vary density, scale, image, motion, and quiet inside one grammar; a dense passage earns a quiet one, and the page ends anchored by a real close. One spacing rhythm throughout, with more space above a heading than below it.
- **Use real, verified imagery when the brief implies it.** Search for the subject's physical object rather than the category; one decisive photo beats five mediocre ones. Verify stock URLs resolve.
- **Author motion as material.** Give the page the form's native motion once, orchestrated, rather than scattered hover effects. Bound expensive effects and keep content visible by default.

Preserve semantics, accessibility, performance, responsiveness, project conventions, and working behavior.

## 7. Inspect and finish

Inspect the rendered change and affected interactions at the sizes the product supports, including the user's reported viewport. For desktop-only work use relevant desktop widths, including a narrow pane where applicable. For native work use the supported device classes and [iOS](ios.md) or [Android](android.md) guidance. Distinguish simulation from device testing.

A capture is evidence only when it is valid, and you validate before you send. Settle or disable entrance motion first: an element hidden by animation timing reads as a missing element and gets fixed into a regression. Capture full-page shots from the document top. Capture the comp comparison at the comp's own pixel dimensions. Then open every file once and confirm it shows what its name claims: no black or blank regions, no wrong section behind a right filename, no half-loaded state. A malformed capture sent onward costs the whole round; the reviewer answers it with `disposition: recapture` and nothing it reviewed binds.

On web projects an available local detector can help verify changed targets. Preserve the scope of any existing hook findings. Native interfaces need native evidence. Correct material issues and recheck the affected views. If evidence is unavailable, explain the limitation.

When an independent finish review adds value, give the reviewer the request, supported viewports, artifact and capture paths, actual approvals, constraints and any measured evidence. Use `impeccable_finish_reviewer` when available or the [review criteria](degraded/finish-reviewer.md). Treat `recapture` as invalid evidence, `fix` as scoped defects and `rebuild` as a discrepancy requiring deeper correction. A `ship` verdict covers only the checks performed.

Track asset provenance privately as needed. Preserve originals, avoid sensitive metadata and keep unrelated files intact. For requested design-system documentation, use [document.md](document.md) and retain approved choices.

Only when using the stateful Impeccable build-phase tool, record the final review disposition with `.agents/skills/impeccable/scripts/impeccable build-phase finish --disposition <ship|fix|rebuild|recapture>` before the final response. A refused `ship` is an unfinished build; report the outstanding phase with the verdict. Any edit after the last captured gate, a fix for a hook finding after `ship` included, voids that capture: run `finish --disposition ship` again before you stop, which rechecks the current files against the gate and names any recapture it needs. Never record `fix` to end a run over an open gate: take the route the gate names, and when the user leaves it open, report that phase as open.

Report the deliverable, how to inspect it, what was verified and any unresolved material issues.
