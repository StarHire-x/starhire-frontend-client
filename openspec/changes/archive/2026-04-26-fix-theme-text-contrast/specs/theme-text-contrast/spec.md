## ADDED Requirements

### Requirement: Theme text contrast is readable in both theme modes
The system SHALL provide theme-specific text color mappings that maintain readable contrast against their corresponding backgrounds in dark mode and light mode.

#### Scenario: Theme-aware text colors are applied in light mode
- **WHEN** the user views a page in light mode
- **THEN** body text, secondary text, and muted text use light-mode text tokens mapped for readable contrast

#### Scenario: Theme-aware text colors are applied in dark mode
- **WHEN** the user views a page in dark mode
- **THEN** body text, secondary text, and muted text use dark-mode text tokens mapped for readable contrast

### Requirement: Components must not hardcode theme-unsafe text colors
The system SHALL avoid hardcoded text colors in shared and reusable UI components when those colors can become unreadable in one theme mode.

#### Scenario: Shared component uses semantic token instead of literal color
- **WHEN** a reusable component renders text with theme-dependent styling
- **THEN** the text color is sourced from a semantic theme token rather than a fixed literal color value

### Requirement: Theme switching preserves text readability
The system SHALL preserve readable text contrast for key labels, helper text, and metadata text when users switch between dark mode and light mode.

#### Scenario: Switching from light to dark mode
- **WHEN** the user toggles the theme from light mode to dark mode
- **THEN** previously readable text remains readable without requiring page reload or manual restyling

#### Scenario: Switching from dark to light mode
- **WHEN** the user toggles the theme from dark mode to light mode
- **THEN** previously readable text remains readable without requiring page reload or manual restyling
