# Changelog

This project follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added

- Added 2× status bar and tooltip previews, a configuration reference and a repository guide in `llms.txt`.

### Changed

- Updated the extension icon and its SVG source.
- Bumped the manifest version to `1.0.1`.
- Excluded documentation screenshots from VSIX packages.

## [1.0.0] - 2026-12-20

### Added

- Added a right-aligned `$(color-mode)` status bar button and the `themeSwitcher.toggle` command.
- Switched the global `workbench.colorTheme` to the preferred light theme when the current name matched the preferred dark theme, and to the preferred dark theme otherwise.
- Read `workbench.preferredLightColorTheme` and `workbench.preferredDarkColorTheme` with fallbacks of `Light Modern` and `Dark Modern`, respectively.
- Displayed the current theme name or `Unknown` on hover and refreshed the tooltip when the color theme setting changed.

[Unreleased]: https://github.com/ronlievens/vscode-light-dark-theme-toggle/compare/v1.0.0...feature/next
[1.0.0]: https://github.com/ronlievens/vscode-light-dark-theme-toggle/tree/v1.0.0
