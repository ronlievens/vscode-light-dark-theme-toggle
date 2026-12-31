import * as vscode from 'vscode';

const commandId = 'themeSwitcher.toggle';
let resources: vscode.Disposable | undefined;

function themeName(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim() && !/[\r\n\0]/.test(value)
    ? value
    : undefined;
}

export function activate(context: vscode.ExtensionContext): void {
  const statusBarItem = vscode.window.createStatusBarItem(
    vscode.StatusBarAlignment.Right,
    Number.MIN_SAFE_INTEGER
  );
  statusBarItem.text = '$(color-mode)';
  statusBarItem.command = commandId;

  let disposed = false;
  const updateTooltip = (): void => {
    if (disposed) return;
    const currentTheme = themeName(
      vscode.workspace.getConfiguration('workbench').get('colorTheme')
    );
    const tooltip = `Switch Theme (Current: ${currentTheme ?? 'Unknown'})`;
    if (statusBarItem.tooltip !== tooltip) {
      statusBarItem.tooltip = tooltip;
    }
  };

  updateTooltip();
  statusBarItem.show();

  const toggleTheme = vscode.commands.registerCommand(commandId, async () => {
    const workbench = vscode.workspace.getConfiguration('workbench');
    const lightTheme = themeName(workbench.get('preferredLightColorTheme')) ?? 'Light Modern';
    const darkTheme = themeName(workbench.get('preferredDarkColorTheme')) ?? 'Dark Modern';
    const currentTheme = themeName(workbench.get('colorTheme'));
    const targetTheme = currentTheme === darkTheme ? lightTheme : darkTheme;
    if (currentTheme === targetTheme) return;

    await workbench.update(
      'colorTheme',
      targetTheme,
      vscode.ConfigurationTarget.Global
    );
    updateTooltip();
  });

  const themeChangeListener = vscode.workspace.onDidChangeConfiguration(
    (event) => {
      if (event.affectsConfiguration('workbench.colorTheme')) {
        updateTooltip();
      }
    }
  );

  resources = new vscode.Disposable(() => {
    disposed = true;
    themeChangeListener.dispose();
    toggleTheme.dispose();
    statusBarItem.dispose();
  });
  context.subscriptions.push(resources);
}

export function deactivate(): void {
  resources?.dispose();
  resources = undefined;
}
