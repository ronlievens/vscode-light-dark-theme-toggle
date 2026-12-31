const assert = require('node:assert/strict');
const { readFile } = require('node:fs/promises');
const { test } = require('node:test');
const vm = require('node:vm');

test('theme toggle, tooltip updates and shutdown', async () => {
  const settings = { colorTheme: {}, preferredDarkColorTheme: ' ', preferredLightColorTheme: false };
  const writes = [];
  const tooltips = [];
  let toggle, listener, shown = 0, disposed = 0;
  const dispose = () => disposed++;
  const item = {
    dispose,
    show() { shown++; },
    get tooltip() { return tooltips.at(-1); },
    set tooltip(value) { tooltips.push(value); }
  };
  const change = () => listener({ affectsConfiguration: key => key === 'workbench.colorTheme' });
  const vscode = {
    Disposable: class {
      constructor(cleanup) { this.cleanup = cleanup; }
      dispose() { this.cleanup?.(); this.cleanup = undefined; }
    },
    StatusBarAlignment: { Right: 2 },
    ConfigurationTarget: { Global: 1 },
    window: { createStatusBarItem: () => item },
    commands: { registerCommand(id, callback) {
      assert.equal(id, 'themeSwitcher.toggle');
      toggle = callback;
      return { dispose };
    } },
    workspace: {
      onDidChangeConfiguration(callback) { listener = callback; return { dispose }; },
      getConfiguration(section) {
        assert.equal(section, 'workbench');
        return {
          get: key => settings[key],
          async update(key, value, target) {
            assert.equal(key, 'colorTheme');
            assert.equal(target, 1);
            writes.push(value);
            settings[key] = value;
            change();
          }
        };
      }
    }
  };
  const mod = { exports: {} };
  vm.runInNewContext(await readFile('dist/extension.js', 'utf8'), {
    module: mod, exports: mod.exports, require(id) { assert.equal(id, 'vscode'); return vscode; }
  });
  const subscriptions = [];
  mod.exports.activate({ subscriptions });
  assert.equal(item.command, 'themeSwitcher.toggle');
  assert.equal(item.text, '$(color-mode)');
  change();
  assert.deepEqual(tooltips, ['Switch Theme (Current: Unknown)']);
  await toggle();
  await toggle();
  assert.deepEqual(writes, ['Dark Modern', 'Light Modern']);
  assert.equal(tooltips.length, 3);
  settings.colorTheme = settings.preferredDarkColorTheme = ' [dark](command:test) ';
  change();
  assert.equal(item.tooltip, 'Switch Theme (Current:  [dark](command:test) )');
  settings.preferredLightColorTheme = settings.colorTheme;
  await toggle();
  assert.equal(writes.length, 2);
  settings.preferredLightColorTheme = 'Custom';
  const pending = toggle();
  mod.exports.deactivate();
  await pending;
  subscriptions.forEach(resource => resource.dispose());
  assert.equal(writes.at(-1), 'Custom');
  assert.equal(tooltips.length, 5);
  assert.equal(shown, 1);
  assert.equal(disposed, 3);
});
