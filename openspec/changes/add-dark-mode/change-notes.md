## Rollout Notes

- Scope includes shared theme provider, global semantic theme tokens, navbar/footer token adoption, and forum desktop token adoption.
- Canonical client storage key: `starhire-theme-mode`.
- Default/fallback behavior: invalid or missing value resolves to light mode.

## Known Follow-ups

- Expand semantic token adoption to additional route-level and modal-level CSS modules outside current in-scope surfaces.
- Address existing lint warnings unrelated to this change to improve long-term maintainability.
- Validate authenticated route states with broader role coverage during product QA pass.

## Rollback Steps

1. Remove persistent mode read/write and force default light mode in theme provider.
2. Remove root `data-theme` assignment logic and keep static colors.
3. Revert token-based style updates in navbar/footer/forum desktop modules.
4. Hide theme toggle from navigation surfaces if any regression appears in production.
