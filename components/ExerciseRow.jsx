import { Ionicons } from '@expo/vector-icons';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { exerciseAssets } from '@/constants/exerciseAssets';
import { cardShadow, colors, textStyles } from '@/constants/theme';

// One exercise in a list: picture, name, a short detail line and an arrow.
export default function ExerciseRow({ exercise, subtitle, onPress }) {
    return (
        <Pressable onPress={onPress} accessibilityRole="button" style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
            <Image source={exerciseAssets[exercise.id].image} style={styles.image} />
            <View style={styles.texts}>
                <Text style={textStyles.label}>{exercise.name}</Text>
                <Text style={textStyles.caption}>{subtitle}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
        </Pressable>
    );
}

const styles = StyleSheet.create({
    row: {
        marginBottom: 10,
        padding: 10,
        paddingRight: 16,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        backgroundColor: colors.card,
        borderRadius: 20,
        boxShadow: cardShadow,
    },
    pressed: {
        opacity: 0.7,
    },
    image: {
        width: 64,
        height: 64,
        borderRadius: 14,
    },
    texts: {
        flex: 1,
        gap: 4,
    },
});
