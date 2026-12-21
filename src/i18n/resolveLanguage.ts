export const FALLBACK_LANGUAGE = 'en';

type DeviceLocale = { languageCode?: string | null };

/**
 * Picks the first device language the app supports, in the order the user set on the device.
 * Falls back to English.
 */
export function resolveLanguage(
  locales: readonly DeviceLocale[],
  supported: readonly string[],
): string {
  for (const { languageCode } of locales) {
    if (languageCode && supported.includes(languageCode)) {
      return languageCode;
    }
  }
  return FALLBACK_LANGUAGE;
}
