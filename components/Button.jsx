import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text } from 'react-native';

import { colors, fonts } from '@/constants/theme';

// Big tappable button.
// variant: 'primary' (white, for the main action) or 'secondary' (dark with a thin border)
export default function Button({ title, icon, onPress, variant = 'primary', disabled = false, style }) {
    const textColor = variant === 'primary' ? colors.black : colors.white;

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
        borderRadius: 28,
        paddingHorizontal: 24,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
    },
    primary: {
        backgroundColor: colors.white,
    },
    secondary: {
        backgroundColor: colors.card,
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
        fontFamily: fonts.semibold,
        fontSize: 16,
        letterSpacing: -0.2,
    },
});
