// Loaded by Jest via setupFilesAfterEnv (package.json). Fails any test that asks i18next for a
// key that isn't in the translation files (#21).
import i18n from './index';

let missing: string[] = [];

// The missingKey event only fires with saveMissing on. Enable it for tests only.
i18n.options.saveMissing = true;
i18n.on('missingKey', (_lngs, _ns, key) => {
  missing.push(key);
});

/** Returns the keys reported missing since the last call, and clears the list. */
export function takeMissingKeys(): string[] {
  const keys = missing;
  missing = [];
  return keys;
}

afterEach(() => {
  const keys = takeMissingKeys();
  if (keys.length > 0) {
    throw new Error(`Missing i18n keys in en.json: ${keys.join(', ')}`);
  }
});
