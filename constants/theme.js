// The look of the whole app in one place.
// Change a value here and every screen that uses it follows.

export const colors = {
    amber: '#FCAC00', // brand color, same as the exercise pictures
    amberLight: '#FFF4D6',
    ink: '#121214', // near-black for text, buttons and dark screens
    inkLight: '#26262B', // cards and buttons on dark screens
    background: '#F6F5F1',
    card: '#FFFFFF',
    text: '#121214',
    textMuted: '#6E6E76',
    border: '#E8E6E0',
    white: '#FFFFFF',
    whiteMuted: 'rgba(255, 255, 255, 0.7)',
    green: '#22C55E',
    red: '#EF4444',
};

// Font names are registered in app/_layout.jsx
export const fonts = {
    regular: 'Barlow-Regular',
    medium: 'Barlow-Medium',
    semibold: 'Barlow-SemiBold',
    bold: 'Barlow-Bold',
    title: 'BarlowCondensed-Bold',
    logo: 'BarlowCondensed-ExtraBoldItalic',
};

// Reusable text styles. Use them like: style={textStyles.title}
export const textStyles = {
    title: { fontFamily: fonts.title, fontSize: 34, lineHeight: 38, color: colors.text },
    heading: { fontFamily: fonts.title, fontSize: 22, lineHeight: 26, color: colors.text },
    body: { fontFamily: fonts.regular, fontSize: 16, lineHeight: 24, color: colors.text },
    label: { fontFamily: fonts.semibold, fontSize: 16, lineHeight: 20, color: colors.text },
    caption: { fontFamily: fonts.medium, fontSize: 13, lineHeight: 18, color: colors.textMuted },
    eyebrow: { fontFamily: fonts.bold, fontSize: 12, letterSpacing: 1.2, textTransform: 'uppercase', color: colors.textMuted },
};

// Soft shadow for white cards
export const cardShadow = '0 4px 14px rgba(18, 18, 20, 0.06)';
