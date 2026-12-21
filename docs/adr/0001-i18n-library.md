# ADR 0001: i18n library

- Status: Accepted (Rafael, 2026-12-20)
- Date: 2026-12-20
- Issue: #21

## Context

Every user-facing string goes through i18n from M0 (CLAUDE.md). English ships first; Portuguese and Spanish come later (`docs/kickoff.md`). The app runs on Expo SDK 58 with Hermes, TypeScript strict, and no network calls. The project prefers Expo-maintained libraries.

Requirements:

1. Read the device language and fall back to English.
2. Translations bundled in the app as JSON (no network, no backend).
3. A missing key must be caught: at compile time where possible, and by a test.
4. Works in Expo Go (no custom native code).
5. Plurals for counts such as "3 days" in later milestones.

There is no Expo-maintained translation library. Expo maintains `expo-localization` for reading device locale settings. Its docs list `lingui-js`, `react-i18next`, `react-intl`, `i18n-js` and `react-native-intlayer` as libraries to pair with it [1]. Expo's localization guide uses `i18n-js` as its example [2].

## Options

| | `i18next` + `react-i18next` | `i18n-js` | Lingui |
|---|---|---|---|
| Version / license (npm, 2026-12-20) | 27.2.16 / 18.0.4, MIT | 4.5.4, MIT | @lingui/core 6.13.0, MIT |
| Activity | ~104 releases of `i18next` in the last 12 months | 8 releases in the last 12 months | active |
| Runtime dependencies | `react-i18next`: `html-parse-stringify` | `lodash`, `bignumber.js`, `make-plural` | needs a compile step (CLI / Babel macro) |
| Missing key at compile time | Yes: typed resources via `CustomTypeOptions` — "a typo or a missing value for a placeholder fails at compile time" [3] | No built-in key typing | Yes, via extraction and compile |
| React integration | `useTranslation()` hook; re-renders on language change [4] | Plain `i18n.t()`; no hook | `<Trans>` / macros |
| Expo / React Native guidance | Dedicated React Native page, names `expo-localization` [5] | Example in Expo's guide [2] | General docs |
| Plurals on Hermes | Needs `Intl.PluralRules`. Hermes' Intl docs don't list `Intl.PluralRules` [6], and i18next's React Native docs say to add the `intl-pluralrules` polyfill [5]. Not verified on a device. | Bundles `make-plural` | Needs a polyfill as well |

## Decision

Use **`i18next` + `react-i18next`** for translations and **`expo-localization`** for the device language.

- Resources: `src/i18n/locales/en.json`, imported and passed as `resources`. With bundled JSON, i18next initializes synchronously, so translations are ready on first render [5].
- Language: the first device locale from `getLocales()` whose `languageCode` is supported; otherwise `en`. `fallbackLng: 'en'`, `supportedLngs: ['en']`.
- Keys are typed through `CustomTypeOptions.resources = typeof en`, so `t('unknown.key')` fails `tsc` [3].
- Tests fail on any missing key: `src/i18n/jest.setup.ts`, loaded through Jest's `setupFilesAfterEnv`, turns on `saveMissing` (tests only) and fails a test whose run triggered i18next's `missingKey` event [7].
- `interpolation.escapeValue: false` (React already escapes output) [4].

Why not `i18n-js`: it is simpler and is Expo's example, but it has no key typing (requirement 3) and pulls in `lodash` and `bignumber.js`. Why not Lingui: it adds a compile step and tooling we don't need for one language in M0.

## Consequences

- Two runtime dependencies plus `expo-localization`, all in `dependencies`.
- `i18next` and `react-i18next` ship major versions often (27 and 18 today). Upgrades are a recurring cost; `npx expo install --check` doesn't cover them.
- **Plurals:** Hermes' Intl docs don't list `Intl.PluralRules` [6], and i18next's React Native docs say to add the `intl-pluralrules` polyfill [5]. Without `Intl.PluralRules`, "only `_one` and `_other` resolve" [8]. That is all English needs, so the `intl-pluralrules` polyfill (2.0.1, ISC) is **not** added now. It must be added, with a test, before the first plural string lands in a language with more forms. Not verified on a device.
- **`expo-localization` config plugin: not added.** `npx expo install` adds it automatically. Without options it still changes native builds: on Android it adds `locale|layoutDirection` to the main activity's `configChanges` and sets `android:supportsRtl` (read in the plugin source, `expo-localization` 58.0.5). Expo Go doesn't use it, and we have no native builds yet (#22). Add it with `supportedLocales` when Portuguese and Spanish arrive. That enables per-app language selection in system settings [2], which is a product decision.
- Android can change the locale without restarting the app [1]. While only English exists this has no effect; revisit with the second language (re-read `getLocales()` on foreground, or `useLocales()`).
- Language is not stored or chosen in-app; the OS per-app language setting covers that [2].
- **Regional variants:** `resolveLanguage` matches the language code only, so regional variants collapse: `pt-BR` and `pt-PT` both become `pt`. When Portuguese arrives, decide whether to support `pt` or `pt-BR`.

## Sources (read 2026-12-20)

1. Expo SDK 58, Localization: https://docs.expo.dev/versions/v58.0.0/sdk/localization/
2. Expo guide, Localization: https://docs.expo.dev/guides/localization/
3. i18next, TypeScript: https://www.i18next.com/overview/typescript
4. i18next, React getting started: https://www.i18next.com/react/getting-started
5. i18next, React Native: https://www.i18next.com/react/react-native
6. Hermes, Internationalization APIs: https://github.com/facebook/hermes/blob/main/doc/IntlAPIs.md
7. i18next, API events (`missingKey`): https://www.i18next.com/overview/api#events
8. i18next, Plurals: https://www.i18next.com/translation-function/plurals
