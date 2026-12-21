import { resolveLanguage } from './resolveLanguage';

describe('resolveLanguage', () => {
  test('uses the device language when it is supported', () => {
    expect(resolveLanguage([{ languageCode: 'en' }], ['en'])).toBe('en');
  });

  test('falls back to English for an unsupported language', () => {
    expect(resolveLanguage([{ languageCode: 'pl' }], ['en'])).toBe('en');
  });

  test('falls back to English when the language code is missing', () => {
    expect(resolveLanguage([{ languageCode: null }], ['en'])).toBe('en');
  });

  test('falls back to English when there are no locales', () => {
    expect(resolveLanguage([], ['en'])).toBe('en');
  });

  test("follows the device's preference order", () => {
    const locales = [{ languageCode: 'de' }, { languageCode: 'pt' }, { languageCode: 'en' }];
    expect(resolveLanguage(locales, ['en', 'pt'])).toBe('pt');
  });
});
