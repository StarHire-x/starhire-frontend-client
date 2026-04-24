## ADDED Requirements

### Requirement: User can enable and disable dark mode
The system SHALL provide a user-accessible control to switch between light mode and dark mode from supported UI surfaces.

#### Scenario: User toggles to dark mode
- **WHEN** the user activates the theme toggle while light mode is active
- **THEN** the system switches to dark mode and updates the visible UI styling accordingly

#### Scenario: User toggles back to light mode
- **WHEN** the user activates the theme toggle while dark mode is active
- **THEN** the system switches to light mode and updates the visible UI styling accordingly

### Requirement: Theme preference persists across sessions
The system SHALL persist the user's selected theme mode on the client and restore it on subsequent visits.

#### Scenario: Restoring previously selected dark mode
- **WHEN** a user who previously selected dark mode opens the application again
- **THEN** the application initializes in dark mode without requiring the user to toggle again

#### Scenario: Restoring previously selected light mode
- **WHEN** a user who previously selected light mode opens the application again
- **THEN** the application initializes in light mode without requiring the user to toggle again

### Requirement: Theme initialization has deterministic fallback
The system SHALL apply a deterministic default theme when no persisted preference is available or the persisted value is invalid.

#### Scenario: No saved preference exists
- **WHEN** a first-time user visits the application and no saved theme preference is present
- **THEN** the application initializes using the configured default theme

#### Scenario: Saved preference value is invalid
- **WHEN** the application loads and finds an unsupported saved theme value
- **THEN** the application ignores the invalid value and applies the configured default theme

### Requirement: Supported pages consume semantic theme tokens
The system SHALL style supported pages and shared components using semantic theme tokens so visual presentation is consistent between modes.

#### Scenario: Dark mode token application
- **WHEN** dark mode is active on a supported page
- **THEN** page background, text, and interactive colors render from dark-mode semantic tokens

#### Scenario: Light mode token application
- **WHEN** light mode is active on a supported page
- **THEN** page background, text, and interactive colors render from light-mode semantic tokens
