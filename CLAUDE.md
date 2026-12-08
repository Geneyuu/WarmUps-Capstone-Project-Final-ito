# WarmUps: notes for Claude

Read README.md (how to run, folders) and CONTRIBUTING.md (branches, commits) and follow both.

## Code

- The owner is a beginner. Write the simplest code that works: plain `if` and `for`, named variables, plain JSX. No clever one-liners, no helpers or props "for later".
- No Tailwind or NativeWind. Each file has its `StyleSheet.create` at the bottom.
- Colors, fonts, text styles and the card shadow come from `constants/theme.js`. Add a new color there first instead of typing it in a screen.
- Import with `@/`, for example `@/components/Button`.
- Every file in `app/` is a route. Shared pieces go in `components/`, never in `app/`. Route file names are lowercase.
- Expo SDK 58, run in Expo Go. Do not add packages that need a development build. Add packages with `npx expo install`.
- Saved data uses the keys in `utils/storage.js`. Do not rename them: users would lose their saved timers, level and profile.
- Exercise videos and pictures are in `constants/exerciseAssets.js`, not in `constants/exercises.js`, because that list is saved to the phone.

## Git

- Each task gets its own branch from `develop`: `feat/`, `fix/`, `chore/`, `docs/` or `refactor/`.
- Commit messages: `type: what changed`.
- Merge into `develop` with `--no-ff`. Merge `develop` into `master` only after the owner has tested it on a phone.
- Do not push unless the owner asks.

## Before calling a change done

```bash
npm run format
npx eslint .
npx expo export --platform ios --output-dir /tmp/warmups-export
npx -y expo-doctor@latest
```

## Known problems

- If `expo start` runs while `app/` has no routes, Expo creates `app/index.tsx` (a Hello World page). Delete it: it clashes with `app/index.jsx`.
- macOS ignores letter case in file names. Rename with `git mv Old.jsx old.jsx`, or git keeps the old name.
- On the web, `Image` and `VideoView` with `StyleSheet.absoluteFill` show at their natural size. Use the `fill` style (`position: 'absolute'`, `width` and `height` `'100%'`).
