// The look of the whole app in one place.
// Change a value here and every screen that uses it follows.

// Black and white, clean and simple
export const colors = {
    background: '#000000', // every screen
    card: '#141414', // cards, rows and inputs
    cardLight: '#242424', // small buttons and chips on top of cards
    border: '#262626',
    text: '#FFFFFF',
    textMuted: '#8E8E93',
    white: '#FFFFFF', // main buttons and selected things
    black: '#000000', // text and icons on top of white
    whiteMuted: 'rgba(255, 255, 255, 0.7)', // text on top of videos and pictures
    red: '#FF453A', // the last seconds of the timer
};

// Archivo for all text, and Geist Mono for small labels. Font names are registered in app/_layout.jsx
export const fonts = {
    regular: 'Archivo-Regular',
    medium: 'Archivo-Medium',
    semibold: 'Archivo-SemiBold',
    bold: 'Archivo-SemiExpanded-Bold', // a little wider: titles and headings
    wide: 'Archivo-Expanded-ExtraBold', // the wide sporty one: big titles, numbers and buttons
    mono: 'GeistMono-Medium', // small labels, like "UPPER BODY · 20S"
};

// Every text in the app uses one of these. Use them like: style={textStyles.title}
// Only these sizes: 40, 30, 22, 20, 16, 14, 13 and 11. Big text gets a negative letterSpacing so it looks tight.
export const textStyles = {
    display: { fontFamily: fonts.wide, fontSize: 40, lineHeight: 44, letterSpacing: -1, textTransform: 'uppercase', color: colors.text }, // home card, intro and category name
    title: { fontFamily: fonts.bold, fontSize: 30, lineHeight: 36, letterSpacing: -1, color: colors.text }, // page titles
    number: { fontFamily: fonts.wide, fontSize: 22, lineHeight: 28, letterSpacing: -0.5, fontVariant: ['tabular-nums'], color: colors.text }, // stats
    heading: { fontFamily: fonts.bold, fontSize: 20, lineHeight: 26, letterSpacing: -0.5, color: colors.text }, // sections and cards
    body: { fontFamily: fonts.regular, fontSize: 16, lineHeight: 24, color: colors.text },
    label: { fontFamily: fonts.semibold, fontSize: 16, lineHeight: 22, letterSpacing: -0.2, color: colors.text },
    button: { fontFamily: fonts.wide, fontSize: 14, lineHeight: 18, letterSpacing: 0.5, textTransform: 'uppercase', color: colors.text }, // text on buttons
    small: { fontFamily: fonts.semibold, fontSize: 13, lineHeight: 18, color: colors.text }, // chips and pills
    caption: { fontFamily: fonts.medium, fontSize: 13, lineHeight: 18, color: colors.textMuted },
    eyebrow: { fontFamily: fonts.mono, fontSize: 11, lineHeight: 14, letterSpacing: 0.5, textTransform: 'uppercase', color: colors.textMuted },
};
