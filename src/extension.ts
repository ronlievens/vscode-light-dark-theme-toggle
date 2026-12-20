import * as vscode from 'vscode';

const commandId = 'themeSwitcher.toggle';

export function activate(context: vscode.ExtensionContext): void {
  const statusBarItem = vscode.window.createStatusBarItem(
    vscode.StatusBarAlignment.Right,
    Number.MIN_SAFE_INTEGER
  );
  statusBarItem.text = '$(color-mode)';
  statusBarItem.command = commandId;

  const updateTooltip = (): void => {
    const currentTheme = vscode.workspace
      .getConfiguration('workbench')
      .get<string>('colorTheme');
    statusBarItem.tooltip = `Switch Theme (Current: ${currentTheme ?? 'Unknown'})`;
  };

  updateTooltip();
  statusBarItem.show();

  const toggleTheme = vscode.commands.registerCommand(commandId, async () => {
    const workbench = vscode.workspace.getConfiguration('workbench');
    const lightTheme = workbench.get<string>(
      'preferredLightColorTheme',
      'Light Modern'
    );
    const darkTheme = workbench.get<string>(
      'preferredDarkColorTheme',
      'Dark Modern'
    );
    const currentTheme = workbench.get<string>('colorTheme');
    const targetTheme = currentTheme === darkTheme ? lightTheme : darkTheme;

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

  context.subscriptions.push(
    statusBarItem,
    toggleTheme,
    themeChangeListener
  );
}
