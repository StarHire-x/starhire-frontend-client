## Context

The app supports dark and light themes, but some text uses hardcoded or mismatched color values that do not maintain readable contrast against theme-specific backgrounds. The issue appears across shared layout elements and page-level components, so the fix must be centralized enough to avoid recurring regressions while still allowing local styling where needed.

## Goals / Non-Goals

**Goals:**
- Introduce a consistent theme color contract for primary text, secondary text, and interactive text in both dark and light modes.
- Remove theme-unsafe text colors from affected components and replace them with tokenized theme-aware values.
- Ensure theme switching preserves readability without requiring component-specific overrides in common cases.

**Non-Goals:**
- Redesigning the visual brand palette beyond what is needed for contrast-safe readability.
- Refactoring unrelated layout or component structure.
- Adding a new theming library or replacing the existing theme mechanism.

## Decisions

1. **Adopt semantic text color tokens for both themes.**  
   Use semantic tokens (for example: `text-primary`, `text-secondary`, `text-muted`, `text-on-accent`) rather than raw color literals in component styles.  
   **Rationale:** semantic tokens make contrast behavior explicit and reusable across pages.  
   **Alternative considered:** patch each failing selector individually with handpicked hex values. Rejected because it is brittle and likely to regress.

2. **Define tokens at shared theme scope, consume in CSS modules.**  
   Keep token definitions in shared/global theme styles and reference them via CSS variables in local modules.  
   **Rationale:** keeps source of truth centralized while preserving component isolation.  
   **Alternative considered:** move all component styles to a single global stylesheet. Rejected because it increases coupling and style collision risk.

3. **Treat low-contrast role/state labels as first-class cases.**  
   Include status labels, metadata text, and helper copy in the audit/fix scope even when they are not part of headline content.  
   **Rationale:** these are common failure points in dark/light mode switches and directly affect usability.  
   **Alternative considered:** scope only to body and heading text. Rejected because it would leave known readability gaps unresolved.

## Risks / Trade-offs

- **[Risk]** Token updates may unintentionally alter visual hierarchy in some pages.  
  **Mitigation:** separate primary/secondary/muted token values and update selectors intentionally by text role.
- **[Risk]** Some third-party or library-styled components may not consume local CSS variables.  
  **Mitigation:** add targeted overrides at integration boundaries where necessary.
- **[Trade-off]** Stricter contrast-safe colors may look less subtle than current styling.  
  **Mitigation:** prioritize readability/accessibility for default states while preserving accent styling for interactive emphasis.

## Migration Plan

1. Add/adjust theme tokens for text contrast in shared theme styles.
2. Update affected components/pages to consume semantic text tokens.
3. Validate key dark/light mode screens and fix any remaining edge selectors.
4. If visual regressions are severe, rollback by restoring previous token values while keeping tokenized selectors in place for faster re-tuning.

## Open Questions

- Should contrast checks target WCAG AA only, or include AAA for specific text classes such as body copy?
- Are there product-approved color constraints that limit how far text token values can move for readability?
