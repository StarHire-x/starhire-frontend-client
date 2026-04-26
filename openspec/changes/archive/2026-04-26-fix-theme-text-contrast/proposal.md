## Why

Some text currently has insufficient contrast in both dark mode and light mode, making parts of the UI hard to read. This needs to be fixed now to restore readability and accessibility across core user flows.

## What Changes

- Audit theme-dependent text and background color pairings used in shared layouts, key pages, and reusable components.
- Define and apply contrast-safe color tokens for text, muted text, and surfaces in both dark and light themes.
- Update affected CSS module styles and shared theme styles to use the new tokenized colors instead of hardcoded values that fail in one theme.
- Ensure role-based and state-specific UI text (status labels, helper text, metadata text) remains readable when themes switch.

## Capabilities

### New Capabilities
- `theme-text-contrast`: Guarantees text remains readable in both dark and light themes by enforcing contrast-safe theme color mappings.

### Modified Capabilities
- None.

## Impact

- Affected code: theme context usage, shared layout/UI styles, and page/component CSS modules with theme-sensitive text colors.
- Affected UX: improved readability and consistency when toggling dark/light mode.
- External APIs/dependencies: none expected.
