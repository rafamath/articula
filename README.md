# Articula

A free, open-source mobile app (iOS and Android) for people living with autoimmune and
inflammatory joint conditions, such as rheumatoid arthritis, psoriatic arthritis, lupus and
ankylosing spondylitis.

Log which joints hurt, how much, for how long and what they look like. Then generate a report
to show your doctor.

> **Not a medical device.** Articula does not diagnose, interpret or give medical advice. It
> records what you log and shows it back to you and your doctor.

## Principles

- **Log, don't interpret.** No scores, suggestions or "insights". Interpretation is your doctor's job.
- **Works when you're in pain.** A log takes under 30 seconds, with large tap targets and little typing.
- **Accessible from day one.** Screen readers, large text and color-independent visuals.
- **Your data stays on your phone.** No account, no server, no analytics.
- **Free forever.** No ads, no paywalls, no in-app purchases.

## Status

Early development. Not yet usable. See the milestones for progress.

## Development

Expo SDK 58, TypeScript (strict), Expo Router for navigation (kept from the default template).

```bash
npm ci            # install dependencies
npx expo start    # start the dev server, then scan the QR code with Expo Go
npx tsc --noEmit  # type check
```

Add Expo packages with `npx expo install <package>`, not `npm install`.

### Folder layout

| Folder | Contents |
|---|---|
| `src/app/` | Expo Router routes only. Every file is a screen; `_layout.tsx` defines navigators. |
| `src/domain/` | Domain types, the joint catalog and commands (`startFlare`, `endFlare`, ...). No React, no SQLite. |
| `src/data/` | Repository implementations, SQLite and migrations. The only place that touches storage. |
| `src/ui/` | Reusable components and screen bodies rendered by routes. |
| `src/i18n/` | Translations and i18n setup. |

## License

[GNU Affero General Public License v3.0](LICENSE).
