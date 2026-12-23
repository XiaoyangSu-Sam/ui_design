<!-- Modified for the ui_design workflow from Impeccable skill v4.10.0 (Paul Bakaus). -->

# Visualize: Direction Comps & Asset Production

Use for requested visual mockups or asset production. A supplied approved mockup does not need regeneration. Preserve project identity, real content, supported devices and authorization boundaries. Use the applicable [surface guidance](new-work-world.md).

A probe tests composition, narrative, hierarchy, density, focal moment, signature use, and image requirements. It is not a second identity workshop. Keep the world's palette, typography direction, material language, component character, imagery stance, and motion grammar fixed: DESIGN.md's on an established world, the chosen direction's on a new one.

## Composition options

Create the requested range of options at the surface’s actual aspect ratio. Reuse available, approved reference art and representative project screenshots when disclosure is permitted. Vary materially different aspects of the layout. Keep source material and user approvals intact.

Only the optional [stateful Impeccable workflow](new-work-comp.md) has a specific comps gate. In that workflow the tool may require three options with sidecars under `.impeccable/mocks/`. Use `--decision-comp` to count an existing option or `--comp` to start from an already approved mockup. Check compatibility before selecting this workflow.

- A comp prompt is short, 150 to 300 words, and carries only what the image model cannot know. The model draws what the prompt names and stops deciding whatever the prompt pins down, so a prompt that specifies everything gets back a template. Open with the surface: the kind of screen it is (a desktop web app, a documentation page, a landing page, a native app screen at its device viewport) for the product, by name, rendered edge to edge with crisp readable text and no browser window, device, or desk around it. Then the product and the visitor's job in plain words, with the real content that answers it: names, numbers with units, the offer or the state, any claim at its honest certainty, and the next action by name. Then what leads this comp, its product concept (summary-led, timeline-led, offer-led, reference-led), and the parts the screen holds in reading order, a phrase each. Then the frame in one line: the product's mark and name, its navigation, its utility controls, and the far edge, so the comp is a finished screen, never a fragment; a page with no navigation says so instead of inventing one. Leave sizes, positions, colours, and component styling out, except a colour, typeface, or brand element the user pinned: that is content, so state it. Self-check every render: if it could hang as a poster, or reads as a photograph with some text on it, it is not a comp; regenerate.
- The look comes from the world, and from a picture wherever one exists. An established world has the screenshot reference above: it carries the look, so the prompt adds one sentence on what the reference contributes and nothing more about style. A catalog world has card images: attach its board and hero as reference images (the NEXT line names them; `impeccable generate-image --ref <board> --ref <hero>`, or the harness image tool's input images) and write one sentence, that the references are style inspiration adapted into a real working product, their layout and content not to be copied. Describing the style as well overrides the picture. A direction with no card images carries its look in two to four sentences of concrete visual law: the ground and main colours with what each does, the type voices, and the one signature that makes it recognisable. No path lists colours past the main few or describes components one by one.
- The subject must be in it. Before accepting a render, point at the subject: a render that depicts the world and nothing of the subject fails however faithful its atmosphere, and the deletion usually rides in on an exclusion list. Regenerate with the subject's content named.
- Judge a comp as the shipped screen: the visitor's job must be readable from the image alone. Name the surface's mode from the render with no caption; a render whose mode cannot be read back is art direction without a surface. Regenerate with the visitor's job as the prompt's spine.
- Commitment is depth, not performance spread across regions. The world enters through one dominant move plus the material, type, and spacing that support it; the remaining regions hold still in that material and keep their content at real reading size. A second element competing with the lead at the same scale is the comp shouting: regenerate keeping the strongest move and quieting the rest. Busy is louder, not bolder.
- When multiple options are in scope, vary the unresolved choices across the shortlisted concepts.
- When one direction is committed, vary the structural uncertainty an image can resolve: what leads the screen, topology, sequence, density, hierarchy, focal composition, or interaction framing.
- Show enough beyond the opening moment to prove the concept can govern the whole surface.
- Do not generate a palette artifact, ask new atmosphere questions, introduce a different type voice, or invent a new motif. If the committed world cannot support the concept, return to the concept shortlist rather than changing the world.

Each comp is a direction test, not a screenshot specification. Core UI text, responsive behavior, accessibility, semantics, and interaction states remain implementation responsibilities.

## Direction and approval

Present options when requested. Proceed with settled choices and any implementation the user authorized. Wait for explicit approval only when the request, an agreed review stage or the selected tool requires it. A delegated choice or simulation is not user approval.

In an authorized stateful workflow, record the chosen path in the brief and the actual approval in its prompt sidecar (`a.png.json` for `a.png`). Set `"approved": true` only for a genuinely approved option. Preserve existing metadata. If the required approval is absent, report the open gate and continue independent work.

## After approval: the comp becomes a spec

The approved comp is a north star for translation into semantic, responsive, accessible code, never a license to recompose: keeping the palette and mood while redrawing the topology is a second art direction. Do not rasterize core UI text or controls. Do not substitute a different visual driver after approval without asking.

Measure layout and palette against the reference. Separate artwork and textures from semantic content, controls and responsive elements. Preserve fidelity to the approved medium and distinguish illustration from real claims. For stateful builds see [measured reproduction](new-work-comp.md).

## Plates and provenance

For a measured build, obtain the reference crop using `impeccable comp-spec --crop <id>` and prepare its plate prompt via `impeccable comp-spec --plate-prompt <id>`. Use only authorized tools and inputs for generation. For isolated cutouts request native transparency. Check alpha, white details and clear gaps against light and dark backgrounds. Keep full-frame images opaque as appropriate.

Preserve originals and source provenance. Do not delete assets as a side effect of reviewing or regenerating them. Keep sensitive prompts, credentials, private identifiers and locations out of shipped metadata. Use `impeccable embed-prompt --scan <dir>` only for authorized provenance checks. For a workflow requiring embedded metadata, use only approved public-safe material. Skip incompatible helpers and report the gap.

Return to [new-work.md](new-work.md) for the direction contract, the phased build, and the finishing pass.
