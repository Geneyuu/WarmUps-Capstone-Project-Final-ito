import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet } from 'react-native';

import { colors } from '@/constants/theme';

// Round button with only an icon (back, close, sound...).
// `label` is what screen readers say, since there is no text.
// variant: 'light' (white), 'glass' (see-through, for on top of photos) or 'dark' (for dark screens)
export default function IconButton({ icon, label, onPress, variant = 'light', size = 44 }) {
    const iconColor = variant === 'light' ? colors.ink : colors.white;

    return (
        <Pressable
            onPress={onPress}
            accessibilityRole="button"
            accessibilityLabel={label}
            hitSlop={8}
            style={({ pressed }) => [styles.button, styles[variant], { width: size, height: size, borderRadius: size / 2 }, pressed && styles.pressed]}
        >
            <Ionicons name={icon} size={size / 2} color={iconColor} />
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    light: {
        backgroundColor: colors.white,
    },
    glass: {
        backgroundColor: 'rgba(0, 0, 0, 0.35)',
    },
    dark: {
        backgroundColor: colors.inkLight,
    },
    pressed: {
        opacity: 0.7,
    },
});
