## 1. Theme Foundation

- [x] 1.1 Refactor shared theme provider to expose canonical mode state and toggle API at app layout scope
- [x] 1.2 Add deterministic initialization logic with default fallback and invalid-value normalization
- [x] 1.3 Persist theme mode using a single client storage key and restore it on app startup

## 2. Tokenized Styling

- [x] 2.1 Define light/dark semantic theme tokens in global styles (background, text, border, muted, interactive)
- [x] 2.2 Apply top-level mode selector (class or data attribute) so global CSS variables switch by active theme
- [x] 2.3 Update shared UI surfaces to consume semantic tokens instead of fixed color literals where in scope

## 3. Feature Integration

- [x] 3.1 Ensure a user-accessible theme toggle is available on supported surfaces
- [x] 3.2 Update targeted page styles (including forum desktop view and other in-scope routes) to render correctly in both modes
- [x] 3.3 Verify navigation between routes preserves active mode without visual reset

## 4. Validation

- [x] 4.1 Add/adjust tests for toggle behavior, persistence, and fallback initialization
- [x] 4.2 Perform manual QA in light/dark mode across desktop/mobile breakpoints for in-scope pages
- [x] 4.3 Document rollout notes, known follow-ups, and rollback steps in change notes
