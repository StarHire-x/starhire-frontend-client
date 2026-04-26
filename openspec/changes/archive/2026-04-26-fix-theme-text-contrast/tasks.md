## 1. Theme Contrast Audit

- [x] 1.1 Identify all shared and page-level text selectors that become unreadable in dark mode or light mode.
- [x] 1.2 Classify affected selectors by text role (primary, secondary, muted, helper, metadata, status label).

## 2. Theme Token and Style Updates

- [x] 2.1 Define or adjust semantic text color tokens for both themes in shared theme/global styles.
- [x] 2.2 Replace hardcoded theme-unsafe text colors in affected CSS modules/components with semantic tokens.
- [x] 2.3 Add targeted overrides for third-party or library-styled components that bypass shared tokens.

## 3. Validation and Stabilization

- [x] 3.1 Verify readability on critical screens in both dark mode and light mode after applying tokenized styles.
- [x] 3.2 Resolve remaining low-contrast edge cases for role/state labels, helper text, and metadata text.
- [x] 3.3 Confirm theme switching keeps text readable without refresh and without component-specific regressions.
- [x] 3.4 Fix remaining contrast regressions on registration and ticket management flows by replacing hardcoded colors with semantic theme tokens.
