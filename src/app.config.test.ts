// Locks in app config decisions. `npx expo install` can add config plugins on its own
// (seen in #38). When a plugin is added deliberately, update this test in the same PR.
import appJson from '../app.json';

const config = appJson.expo as Record<string, unknown>;

function pluginNames(plugins: unknown[]): string[] {
  return plugins.map((p) => (Array.isArray(p) ? String(p[0]) : String(p)));
}

describe('app.json', () => {
  test('has no web configuration (iOS and Android only, #38)', () => {
    expect(config).not.toHaveProperty('web');
  });

  test('uses exactly the expected config plugins', () => {
    expect(pluginNames(config.plugins as unknown[])).toEqual([
      'expo-router',
      'expo-splash-screen',
      'demo-missing-plugin',
    ]);
  });
});
