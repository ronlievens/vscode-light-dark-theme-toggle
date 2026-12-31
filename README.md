# Light/Dark Theme Toggle

Click the half-filled circle on the right of the VS Code status bar to switch between your preferred light and dark themes. Hover over the icon to see the current theme name.

![Status bar with the Dark Modern tooltip](images/screenshots/dark-hover.png)

## 1. Installation & quick start

Use VS Code 1.85.0 or later in the 1.x series.
Install from:
- [VisualStudio Marketplace](https://marketplace.visualstudio.com/items?itemName=ronlievens.light-dark-theme-toggle)
- [Open VSX Registry](https://open-vsx.org/extension/ronlievens/light-dark-theme-toggle)

Or run commands:
```sh
code --install-extension ronlievens.light-dark-theme-toggle
```

For a local VSIX, supply its path. For example, after building this checkout, run

```sh
code --install-extension ./light-dark-theme-toggle-1.0.1.vsix
```

Open User Settings, search for each preferred theme setting below and choose an installed theme. Alternatively, merge these entries into your user settings JSON.

```json
{
  "workbench.preferredLightColorTheme": "Light Modern",
  "workbench.preferredDarkColorTheme": "Dark Modern"
}
```

Choose two different names so each click produces a visible change.

## 2. Status bar behavior & states

The icon stays the same. A click and the command both compare the current theme name with the preferred dark name **exactly**. For example, a different dark theme switches to your preferred dark theme first.

| Current setting | Icon | Hover tooltip | Click or command selects |
| --- | --- | --- | --- |
| Preferred light, distinct from dark | ![Light icon](images/screenshots/light-idle.png) | ![Switch Theme (Current: Light Modern)](images/screenshots/light-hover.png) | Preferred dark |
| Preferred dark | ![Dark icon](images/screenshots/dark-idle.png) | ![Switch Theme (Current: Dark Modern)](images/screenshots/dark-hover.png) | Preferred light |
| Any other name | `$(color-mode)` | `Switch Theme (Current: <name>)` | Preferred dark |
| Missing or null | `$(color-mode)` | ![Switch Theme (Current: Unknown)](images/screenshots/unknown-hover.png) | Preferred dark |

The 2× previews use the extension’s tooltip text and color-mode glyph on VS Code Modern theme surfaces. There is no theme picker or custom label.

## 3. Configuration reference

The manifest contributes no extension settings. All four settings below belong to [VS Code](https://code.visualstudio.com/docs/configure/themes). The fallback column shows what the extension supplies when a value is unavailable. VS Code may already provide a default.

| Key | Type | Extension fallback | Description |
| --- | --- | --- | --- |
| `workbench.colorTheme` | string | None | Current name used for comparison and hover text. Switching writes the global user setting. |
| `workbench.preferredLightColorTheme` | string | `Light Modern` | Target when the current name matches the preferred dark name. |
| `workbench.preferredDarkColorTheme` | string | `Dark Modern` | Comparison name and target for every other current value. |
| `window.autoDetectColorScheme` | boolean | None | VS Code can follow the system color scheme. The extension neither reads nor changes this setting. |

## 4. Commands & keybindings

| Command ID | Command Palette title | Default shortcut | Behavior |
| --- | --- | --- | --- |
| `themeSwitcher.toggle` | Theme Switcher: Switch Theme | None | Selects the target described above and refreshes the tooltip. |

To assign a shortcut, open Keyboard Shortcuts and search for `themeSwitcher.toggle`.

## 5. Building from source

Run these commands from the repository root with Node.js and npm installed.

```sh
npm ci
npm run compile
npx @vscode/vsce package
```

Use `npm run watch` for incremental compilation during development. Packaging runs `npm run vscode:prepublish`, which calls `npm run compile` again. The screenshot files stay outside the VSIX.

[MIT license](LICENSE)
