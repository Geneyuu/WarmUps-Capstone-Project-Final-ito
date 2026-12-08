import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text } from 'react-native';

import { colors, fonts } from '@/constants/theme';

// Big tappable button.
// variant: 'dark' (black), 'amber' (brand color) or 'light' (white with a border)
export default function Button({ title, icon, onPress, variant = 'dark', disabled = false, style }) {
    const textColor = variant === 'dark' ? colors.white : colors.ink;

    return (
        <Pressable
            onPress={onPress}
            disabled={disabled}
            accessibilityRole="button"
            style={({ pressed }) => [styles.button, styles[variant], pressed && styles.pressed, disabled && styles.disabled, style]}
        >
            {icon && <Ionicons name={icon} size={20} color={textColor} />}
            <Text style={[styles.title, { color: textColor }]}>{title}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        height: 56,
        borderRadius: 18,
        paddingHorizontal: 24,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
    },
    dark: {
        backgroundColor: colors.ink,
    },
    amber: {
        backgroundColor: colors.amber,
    },
    light: {
        backgroundColor: colors.white,
        borderWidth: 1,
        borderColor: colors.border,
    },
    pressed: {
        opacity: 0.85,
        transform: [{ scale: 0.98 }],
    },
    disabled: {
        opacity: 0.4,
    },
    title: {
        fontFamily: fonts.bold,
        fontSize: 16,
    },
});
