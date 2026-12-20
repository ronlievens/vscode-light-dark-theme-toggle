# Light/Dark Theme Toggle

Light/Dark Theme Toggle adds a status bar button to quickly switch between the preferred light and dark themes configured in Visual Studio Code.

## Usage

Select the contrast icon at the right side of the status bar, or run **Theme Switcher: Switch Theme** from the Command Palette.

When the current theme matches the configured dark theme, the command switches to the light theme. Otherwise, it switches to the dark theme. The selected theme is saved to the global `workbench.colorTheme` setting.

To use a keyboard shortcut, assign one to **Theme Switcher: Switch Theme** in **File > Preferences > Keyboard Shortcuts** (**Code > Settings > Keyboard Shortcuts** on macOS).

## Settings

The extension reads VS Code's built-in preferred theme settings:

* `workbench.preferredLightColorTheme` is used when switching from the preferred dark theme. It defaults to `Light Modern`.
* `workbench.preferredDarkColorTheme` is used in all other cases. It defaults to `Dark Modern`.

Configure them in VS Code Settings or in `settings.json`. These are the same settings VS Code uses for automatic theme switching based on the operating system's color scheme.

## Requirements

* Visual Studio Code 1.85 or later
* Node.js and npm to build the extension

## Build

Run these commands from the repository root:

```sh
npm ci
npm run vscode:prepublish
```

## Install locally

Package the extension as a VSIX and install it in your default VS Code profile:

```sh
npx @vscode/vsce package
code --install-extension light-dark-theme-toggle-1.0.0.vsix --force
```

To install it in a named profile, add `--profile "Profile name"` to the install command. If the `code` command is not available in your terminal, run **Shell Command: Install 'code' command in PATH** from the Command Palette, then restart the terminal.

## License

This project is distributed under the [MIT License](./LICENSE).

## About

Light/Dark Theme Toggle provides a lightweight way to switch between two themes using the standard VS Code theme setting.
