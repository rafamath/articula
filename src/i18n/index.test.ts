import type { Locale } from 'expo-localization';

const mockGetLocales = jest.fn<Partial<Locale>[], []>();

jest.mock('expo-localization', () => ({
  getLocales: () => mockGetLocales(),
}));

// Load a fresh copy of the i18n module with the mocked device locale.
function loadI18n(languageTag: string, languageCode: string) {
  mockGetLocales.mockReturnValue([{ languageTag, languageCode }]);
  let i18n!: typeof import('./index').default;
  jest.isolateModules(() => {
    // Jest's isolateModules needs a synchronous require; dynamic import() needs ESM mode.
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    i18n = require('./index').default;
  });
  return i18n;
}

describe('i18n setup', () => {
  beforeEach(() => mockGetLocales.mockReset());

  test('reads the device locale through expo-localization', () => {
    const i18n = loadI18n('en-US', 'en');
    expect(mockGetLocales).toHaveBeenCalled();
    expect(i18n.language).toBe('en');
  });

  test('falls back to English for an unsupported device language', () => {
    const i18n = loadI18n('pl-PL', 'pl');
    expect(i18n.language).toBe('en');
    expect(i18n.t('placeholder.title')).toBe('Articula');
  });
});
