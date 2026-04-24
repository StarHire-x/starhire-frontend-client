## Why

The frontend has a partial dark mode toggle, but theme behavior is not consistently applied across pages and does not persist across sessions. Users need a reliable, accessible dark mode to reduce eye strain and improve usability in low-light environments.

## What Changes

- Introduce a capability-level dark mode system for the Next.js client that supports light and dark themes across key user-facing surfaces.
- Persist user theme preference so selected mode is restored on reload and across navigation.
- Standardize theme tokens (background, text, border, interactive states) so components can consume consistent color semantics.
- Add explicit behavior for initial theme resolution and fallback when no preference exists.

## Capabilities

### New Capabilities
- `dark-mode-theming`: Defines user-facing requirements for theme selection, persistence, and application of dark mode styles across supported pages/components.

### Modified Capabilities
- None.

## Impact

- Affected code: global layout/theme context, shared UI components, and page-level styles.
- Potential API/data impact: optional use of local storage for client-side preference persistence.
- Dependencies: no new backend dependency expected; frontend styling and context usage will be expanded.
