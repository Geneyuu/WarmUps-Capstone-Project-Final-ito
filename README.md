# WarmUps

A basketball warm-up app made with Expo (React Native). It has video demos of 18 warm-up exercises, a timed workout with a voice coach, and timers that change with your level (Beginner, Casual or Regular).

Capstone project, Cavite State University.

## Run it on your phone

1. Install **Expo Go** from the App Store or Play Store. Use the latest version: this project uses **Expo SDK 58**.
2. Install the packages:

    ```bash
    npm install
    ```

3. Start the app:

    ```bash
    npx expo start
    ```

4. Scan the QR code. iPhone: use the Camera app. Android: use the Expo Go app. Your phone and computer must be on the same Wi-Fi.

If Expo Go shows an error after you pull changes or switch branches, stop the server with `Ctrl + C` and start it again with a clean cache:

```bash
npx expo start -c
```

## Scripts

| Command          | What it does                                      |
| ---------------- | ------------------------------------------------- |
| `npm start`      | Starts the app for Expo Go                        |
| `npm run web`    | Opens the app in the browser                      |
| `npm run lint`   | Checks the code for mistakes                      |
| `npm run format` | Formats the code with Prettier (4 spaces, quotes) |

## Folders

```
app/                 Screens. Every file here is a route (Expo Router).
  index.jsx          Intro screen, loads the saved data
  onboarding.jsx     First-time welcome slides
  (tabs)/            The tabs: home, search, settings
  about.jsx          About us, opened from Settings
  category/[id].jsx  Exercises of one category
  exercise/[id].jsx  Video and steps of one exercise
  start.jsx          Choose the recommended or a custom order
  workout.jsx        The timed workout
components/          Pieces used by more than one screen (buttons, modals, rows)
  workout/           Pieces of the workout screen (timer ring, rest, finish)
constants/           Fixed data: exercises, categories, levels and the theme
store/               Redux: exercise timers, level and profile
utils/               Small helpers: saving to the phone, exercise times
assets/              Fonts, images, videos and sounds
```

## Design

Black and white: black screens, dark gray cards, white buttons. The exercise pictures are black and white too. The videos stay in color.

Every color, font and text style is in `constants/theme.js`. Use those instead of typing a color in a screen. Styles are written with `StyleSheet.create` (no Tailwind).

The tab bar is our own small component in `app/(tabs)/_layout.jsx`: a floating glass pill with the three tabs (every tab the same width) and a round start button on the right. The glass is a blur from `expo-blur`. On Android it shows as see-through dark gray instead of a blur. Scrolling screens in the tabs need about `120` bottom padding so the last item is not hidden behind it.

Fonts: Archivo for text (its wide "Expanded" cut for big titles, numbers and buttons) and Geist Mono for small labels (Open Font License, see the `-OFL.txt` files in `assets/fonts/`). Every text uses one of the `textStyles` in `constants/theme.js`, so the sizes stay the same on every page.

Icons: [Lucide](https://lucide.dev/icons/) thin line icons from `lucide-react-native`.

## Working together

Read [CONTRIBUTING.md](CONTRIBUTING.md) before you start: it explains the branches and commit messages.
