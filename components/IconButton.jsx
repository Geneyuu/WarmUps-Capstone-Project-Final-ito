import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet } from 'react-native';

import { colors } from '@/constants/theme';

// Round button with only an icon (back, close, sound...).
// `label` is what screen readers say, since there is no text.
// variant: 'dark' (dark gray) or 'glass' (see-through, for on top of videos)
export default function IconButton({ icon, label, onPress, variant = 'dark', size = 44 }) {
    return (
        <Pressable
            onPress={onPress}
            accessibilityRole="button"
            accessibilityLabel={label}
            hitSlop={8}
            style={({ pressed }) => [styles.button, styles[variant], { width: size, height: size, borderRadius: size / 2 }, pressed && styles.pressed]}
        >
            <Ionicons name={icon} size={size / 2} color={colors.white} />
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    dark: {
        backgroundColor: colors.cardLight,
    },
    glass: {
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
    },
    pressed: {
        opacity: 0.7,
    },
});
