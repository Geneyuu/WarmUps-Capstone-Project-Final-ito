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

// Font names are registered in app/_layout.jsx
export const fonts = {
    regular: 'Inter-Regular',
    medium: 'Inter-Medium',
    semibold: 'Inter-SemiBold',
    bold: 'Inter-Bold',
    mono: 'GeistMono-Medium', // small labels, like "UPPER BODY · 20S"
};

// Reusable text styles. Use them like: style={textStyles.title}
// Big text gets a negative letterSpacing so it looks tight and strong.
export const textStyles = {
    title: { fontFamily: fonts.bold, fontSize: 32, lineHeight: 38, letterSpacing: -1, color: colors.text },
    heading: { fontFamily: fonts.bold, fontSize: 20, lineHeight: 26, letterSpacing: -0.5, color: colors.text },
    body: { fontFamily: fonts.regular, fontSize: 16, lineHeight: 24, color: colors.text },
    label: { fontFamily: fonts.semibold, fontSize: 16, lineHeight: 22, letterSpacing: -0.2, color: colors.text },
    caption: { fontFamily: fonts.medium, fontSize: 13, lineHeight: 18, color: colors.textMuted },
    eyebrow: { fontFamily: fonts.mono, fontSize: 11, letterSpacing: 1, textTransform: 'uppercase', color: colors.textMuted },
};
