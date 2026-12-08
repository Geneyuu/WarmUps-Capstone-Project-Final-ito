import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';

import Button from '@/components/Button';
import { categories } from '@/constants/categories';
import { intensityLevels } from '@/constants/intensity';
import { colors, fonts, textStyles } from '@/constants/theme';
import { getTotalMinutes } from '@/utils/exercises';

// Bottom sheet that opens from the basketball button or the "Start warm-up" button.
export default function StartSheet() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const exercises = useSelector((state) => state.exercises.list);
    const intensity = useSelector((state) => state.exercises.intensity) ?? 'beginner';
    const [mode, setMode] = useState('recommended'); // 'recommended' or 'custom'
    const [order, setOrder] = useState(['upper', 'lower', 'dynamic']);

    const level = intensityLevels.find((item) => item.id === intensity);

    // Swap a body part with the one above it
    function moveUp(position) {
        const newOrder = [...order];
        newOrder[position - 1] = order[position];
        newOrder[position] = order[position - 1];
        setOrder(newOrder);
    }

    function handleStart() {
        // The custom order is sent as text, for example "lower,upper,dynamic"
        const params = mode === 'custom' ? { order: order.join(',') } : {};
        router.replace({ pathname: '/workout', params });
    }

    return (
        <View style={styles.backdrop}>
            <Pressable style={StyleSheet.absoluteFill} onPress={() => router.back()} accessibilityLabel="Close" />

            <View style={[styles.sheet, { paddingBottom: insets.bottom + 16 }]}>
                <View style={styles.handle} />
                <Text style={textStyles.title}>Choose your warm-up</Text>
                <Text style={styles.subtitle}>
                    {exercises.length} exercises · about {getTotalMinutes(exercises, intensity)} min · {level.label} level
                </Text>

                <ModeOption title="Recommended" description="A balanced full-body routine in the best order." icon="star" isSelected={mode === 'recommended'} onPress={() => setMode('recommended')} />
                <ModeOption title="Custom order" description="Choose which body part you warm up first." icon="swap-vertical" isSelected={mode === 'custom'} onPress={() => setMode('custom')} />

                {mode === 'custom' &&
                    order.map((categoryId, position) => (
                        <View key={categoryId} style={styles.orderRow}>
                            <Text style={styles.orderNumber}>{position + 1}</Text>
                            <Text style={[textStyles.label, styles.flex]}>{categories.find((category) => category.id === categoryId).title}</Text>
                            <Pressable
                                onPress={() => moveUp(position)}
                                disabled={position === 0}
                                accessibilityRole="button"
                                accessibilityLabel="Move up"
                                hitSlop={8}
                                style={[styles.moveButton, position === 0 && styles.disabled]}
                            >
                                <Ionicons name="arrow-up" size={18} color={colors.white} />
                            </Pressable>
                        </View>
                    ))}

                <Button title="Start warm-up" icon="play" onPress={handleStart} style={styles.startButton} />
            </View>
        </View>
    );
}

function ModeOption({ title, description, icon, isSelected, onPress }) {
    return (
        <Pressable
            onPress={onPress}
            accessibilityRole="radio"
            accessibilityState={{ checked: isSelected }}
            style={({ pressed }) => [styles.option, isSelected && styles.optionSelected, pressed && styles.pressed]}
        >
            <View style={[styles.optionIcon, isSelected && styles.optionIconSelected]}>
                <Ionicons name={icon} size={20} color={isSelected ? colors.black : colors.textMuted} />
            </View>
            <View style={styles.flex}>
                <Text style={textStyles.label}>{title}</Text>
                <Text style={textStyles.caption}>{description}</Text>
            </View>
            <Ionicons name={isSelected ? 'radio-button-on' : 'radio-button-off'} size={22} color={isSelected ? colors.white : colors.textMuted} />
        </Pressable>
    );
}

const styles = StyleSheet.create({
    backdrop: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(0, 0, 0, 0.75)',
    },
    sheet: {
        padding: 20,
        backgroundColor: colors.background,
        borderWidth: 1,
        borderBottomWidth: 0,
        borderColor: colors.border,
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
    },
    handle: {
        width: 40,
        height: 5,
        marginBottom: 16,
        alignSelf: 'center',
        backgroundColor: colors.cardLight,
        borderRadius: 3,
    },
    subtitle: {
        ...textStyles.caption,
        marginTop: 2,
        marginBottom: 18,
    },
    option: {
        marginBottom: 10,
        padding: 14,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        backgroundColor: colors.card,
        borderWidth: 1.5,
        borderColor: colors.border,
        borderRadius: 18,
    },
    optionSelected: {
        borderColor: colors.white,
    },
    pressed: {
        opacity: 0.8,
    },
    optionIcon: {
        width: 44,
        height: 44,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.cardLight,
        borderRadius: 14,
    },
    optionIconSelected: {
        backgroundColor: colors.white,
    },
    flex: {
        flex: 1,
    },
    orderRow: {
        marginBottom: 8,
        marginLeft: 12,
        padding: 10,
        paddingLeft: 14,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        backgroundColor: colors.card,
        borderRadius: 14,
    },
    orderNumber: {
        width: 26,
        height: 26,
        overflow: 'hidden',
        textAlign: 'center',
        lineHeight: 26,
        backgroundColor: colors.white,
        borderRadius: 13,
        fontFamily: fonts.bold,
        fontSize: 13,
        color: colors.black,
    },
    moveButton: {
        width: 36,
        height: 36,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.cardLight,
        borderRadius: 18,
    },
    disabled: {
        opacity: 0.3,
    },
    startButton: {
        marginTop: 12,
    },
});
