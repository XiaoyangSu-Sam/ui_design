<!-- Modified for the ui_design workflow from Impeccable skill v4.10.0 (Paul Bakaus). -->

# Craft floor

Use relevant checks for the affected UI. The user’s current brief overrides aesthetic defaults here. Preserve accessibility, product truth and safety. Reuse valid evidence from existing hooks.

## Verify

Check the rendered result at supported sizes. Reuse the same render for related checks.

- **Contrast.** Check body and placeholder text for at least 4.5:1, large text for at least 3:1. Check secondary text on colored surfaces.
- **Depth:** shadows carry an offset and a soft blur. A zero-offset colored halo is decoration.
- **Spacing:** tight groups, generous separation, more space above a heading than below it. Read the computed values.
- **Type.** Check line length, heading balance, spacing and hierarchy with actual copy across supported widths.
- **Motion:** one authored moment, not scattered effects and not one identical entrance on every section. Exponential ease-out from an already-visible default. Reach past transform and opacity: blur, backdrop-filter, clip-path, mask, and shadow belong to the palette when they stay smooth.
- **States:** hover, disabled, loading, error, empty. Plus real content, working controls, responsive composition, keyboard focus.
- **Browser surfaces.** Check focus visibility, text selection, scrollbars and numerical alignment where they affect readability or control behavior.
- **Copy:** the product's own language. Controls name their action; errors name the problem and the recovery.
- **Coverage:** every brief requirement present and findable within seconds.

## Review common patterns

Assess the following choices in context. Keep them where they serve explicit requirements, accessibility or the existing product.

Page scaffolds:

- Repeated or nested cards that obscure hierarchy or grouping.
- The hero-metric template: big number, small label, supporting stats, accent.
- An eyebrow above a heading that adds no useful context.
- Section numbers (01 / 02 / 03) unless the sequence itself carries information the reader needs.
- A modal for a task that needs neither interruption nor protected focus.

Surface habits:

- Gradient text. Emphasis comes from weight or size.
- Glass and blur as decoration rather than as a specific effect.
- A bar down one side of a rounded box (a one-sided border, inset shadow or pseudo-element), any colour or state. Use a full border, a tint, or a leading icon or label.
- Hard offset shadows (`box-shadow: 4px 4px 0`) outside a world that is actually neobrutalist. The zero-blur block shadow is a costume, not a depth system; a world that did not choose it never earns it as a default.
- Sparklines, progress rings, and soft-shadowed rounded rectangles standing in for content.
- Monospace as a costume for "technical" rather than for code, data, or measurement.
- Display fonts that conflict with approved typography. Reuse suitable assets. Respect licenses and authorization before obtaining additional fonts.
- Unicode glyphs or emoji standing in for an icon system. Icons are drawn, from a real library or authored SVG, in one consistent stroke and weight.
- Geometric masks standing in for organic contours. A circle, polygon, or radial-gradient cutout approximating a photographic subject's edge is the cheap version of the effect and reads worse than omitting it. Derive an alpha matte from the actual image, or produce a cut-out asset.
- Light or dark picked by category. Pick it from the use scene: who, where, under what ambient light.

- Tracking, corner radii or shadows that interfere with legibility or clash with the established component system.
- Illustration styles that conflict with the brief. Use a medium suited to the subject, including vector art for crisp geometry, diagrams and animated linework.
- Backgrounds are surfaces, textured only from the subject's world. `repeating-linear-gradient` stripes and two-axis grid overlays need an actual canvas, map, blueprint, or measuring tool under them.
- Claims and configuration come from supplied truth; label illustrative values honestly. Naming a concept and then ironizing it is not a claim.

Check the result against the agreed purpose, content and direction.
