## Context

The application currently exposes a client-side theme context and a dark mode toggle component, but dark mode behavior is inconsistent across routes and visual surfaces. Theme selection is not reliably persisted, and component styles are not consistently derived from a shared token set. This change needs a predictable theming contract that can be applied across app routes without backend changes.

## Goals / Non-Goals

**Goals:**
- Provide a stable, app-wide light/dark theme model with explicit initialization behavior.
- Persist user theme preference on the client so the selected theme survives refreshes and navigation.
- Define a reusable token-driven styling approach so pages/components can consume consistent theme semantics.
- Ensure dark mode works on primary user-facing pages without requiring API changes.

**Non-Goals:**
- Creating a full design-system refactor of every existing component in one release.
- Adding server-side user preference storage for theme mode.
- Introducing additional themes beyond light and dark.

## Decisions

1. Use a centralized theme state provider at app layout level.
- Rationale: A single source of truth avoids page-level drift and allows all child components to consume mode and toggle behavior.
- Alternative considered: per-page local theme state. Rejected because it causes inconsistent behavior during navigation.

2. Persist selected mode in browser storage with deterministic startup fallback.
- Rationale: Local persistence keeps implementation simple and avoids backend coupling.
- Alternative considered: cookie/server profile persistence. Deferred because it increases integration complexity and requires backend updates.

3. Expose semantic theme tokens (for background, text, border, muted, and interactive colors) through CSS variables.
- Rationale: Semantic tokens keep component styles stable while enabling mode-specific values.
- Alternative considered: direct hardcoded color overrides in each component. Rejected due to maintenance burden and inconsistency risk.

4. Apply theme mode using a top-level data attribute/class consumed by global styles.
- Rationale: This gives predictable CSS targeting and avoids manually passing style props across the tree.
- Alternative considered: inline style objects only. Rejected because it does not scale for pseudo states and complex component styling.

## Risks / Trade-offs

- [Risk] Flash of incorrect theme during initial render when preference is loaded on client. -> Mitigation: initialize with deterministic default and apply persisted mode at earliest client lifecycle point.
- [Risk] Existing components with fixed colors may remain visually inconsistent. -> Mitigation: prioritize high-traffic surfaces first and migrate remaining components incrementally.
- [Risk] Multiple storage keys/legacy theme values could create migration ambiguity. -> Mitigation: use one canonical storage key and normalize unknown values to light mode.

## Migration Plan

1. Introduce and document canonical theme state + token mapping in the shared provider and global styles.
2. Wire persistence key read/write and fallback behavior.
3. Update targeted pages/components to consume tokens rather than hardcoded colors.
4. Validate behavior across navigation, refresh, and both modes.
5. Rollback strategy: disable persisted mode read, default to light mode, and keep toggle hidden if regressions are found.

## Open Questions

- Should system preference (`prefers-color-scheme`) be used as the first-time default when no user preference exists?
- Which exact routes/pages are in scope for initial rollout versus follow-up rollout?
- Should forum-specific styling adjustments be included in this change or tracked separately?
