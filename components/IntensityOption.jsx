import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, textStyles } from '@/constants/theme';

// A selectable card for one warm-up level (Beginner, Casual, Regular).
export default function IntensityOption({ level, isSelected, onPress }) {
    return (
        <Pressable
            onPress={onPress}
            accessibilityRole="radio"
            accessibilityState={{ checked: isSelected }}
            style={({ pressed }) => [styles.option, isSelected && styles.optionSelected, pressed && styles.pressed]}
        >
            <View style={[styles.check, isSelected && styles.checkSelected]}>{isSelected && <Ionicons name="checkmark" size={14} color={colors.black} />}</View>
            <View style={styles.texts}>
                <Text style={textStyles.label}>{level.label}</Text>
                <Text style={textStyles.caption}>{level.description}</Text>
            </View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    option: {
        marginBottom: 10,
        padding: 16,
        flexDirection: 'row',
        gap: 14,
        backgroundColor: colors.card,
        borderWidth: 1.5,
        borderColor: colors.border,
        borderRadius: 18,
    },
    optionSelected: {
        backgroundColor: colors.cardLight,
        borderColor: colors.white,
    },
    pressed: {
        opacity: 0.8,
    },
    check: {
        width: 24,
        height: 24,
        marginTop: 1,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1.5,
        borderColor: colors.border,
        borderRadius: 12,
    },
    checkSelected: {
        backgroundColor: colors.white,
        borderColor: colors.white,
    },
    texts: {
        flex: 1,
        gap: 4,
    },
});
