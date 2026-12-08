import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Image, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { useDispatch } from 'react-redux';

import Button from '@/components/Button';
import { exerciseAssets } from '@/constants/exerciseAssets';
import { exercises as defaultExercises } from '@/constants/exercises';
import { colors, fonts, textStyles } from '@/constants/theme';
import { saveExerciseTimes } from '@/store/exercisesSlice';
import { getTimes } from '@/utils/exercises';

// Change the work and rest time of one exercise, within the recommended range.
// The parent only renders it while it is open.
export default function EditTimerModal({ exercise, intensity, onClose }) {
    const dispatch = useDispatch();
    const times = getTimes(exercise, intensity);
    const [duration, setDuration] = useState(times.duration);
    const [rest, setRest] = useState(times.rest);

    // The recommended range always comes from the original data
    const limits = defaultExercises.find((item) => item.id === exercise.id).intensity[intensity];

    function handleSave() {
        dispatch(saveExerciseTimes({ id: exercise.id, intensity, duration, rest }));
        onClose();
    }

    return (
        <Modal visible transparent animationType="fade" statusBarTranslucent onRequestClose={onClose}>
            <View style={styles.backdrop}>
                <View style={styles.card}>
                    <View style={styles.header}>
                        <Image source={exerciseAssets[exercise.id].image} style={styles.image} />
                        <View style={styles.flex}>
                            <Text style={textStyles.heading}>{exercise.name}</Text>
                            <Text style={textStyles.caption}>Timers for the {intensity} level</Text>
                        </View>
                    </View>

                    <Stepper label="Work time" value={duration} min={limits.duration.min} max={limits.duration.max} onChange={setDuration} />
                    <Stepper label="Rest time" value={rest} min={limits.restDuration.min} max={limits.restDuration.max} onChange={setRest} />

                    <View style={styles.buttons}>
                        <Button title="Cancel" variant="secondary" onPress={onClose} style={styles.flex} />
                        <Button title="Save" onPress={handleSave} style={styles.flex} />
                    </View>
                </View>
            </View>
        </Modal>
    );
}

// [ - ]  25s  [ + ]  that stays between min and max
function Stepper({ label, value, min, max, onChange }) {
    return (
        <View style={styles.stepper}>
            <View style={styles.flex}>
                <Text style={textStyles.label}>{label}</Text>
                <Text style={textStyles.caption}>
                    Range: {min}–{max}s
                </Text>
            </View>
            <StepButton icon="remove" label={`Decrease ${label}`} disabled={value <= min} onPress={() => onChange(value - 1)} />
            <Text style={styles.value}>{value}s</Text>
            <StepButton icon="add" label={`Increase ${label}`} disabled={value >= max} onPress={() => onChange(value + 1)} />
        </View>
    );
}

function StepButton({ icon, label, disabled, onPress }) {
    return (
        <Pressable
            onPress={onPress}
            disabled={disabled}
            accessibilityRole="button"
            accessibilityLabel={label}
            hitSlop={6}
            style={({ pressed }) => [styles.stepButton, pressed && styles.pressed, disabled && styles.disabled]}
        >
            <Ionicons name={icon} size={20} color={colors.white} />
        </Pressable>
    );
}

const styles = StyleSheet.create({
    backdrop: {
        flex: 1,
        padding: 20,
        justifyContent: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.75)',
    },
    card: {
        padding: 20,
        backgroundColor: colors.background,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 28,
    },
    header: {
        marginBottom: 20,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
    },
    image: {
        width: 64,
        height: 64,
        borderRadius: 16,
    },
    flex: {
        flex: 1,
    },
    stepper: {
        marginBottom: 10,
        padding: 14,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        backgroundColor: colors.card,
        borderRadius: 18,
    },
    stepButton: {
        width: 40,
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.cardLight,
        borderRadius: 20,
    },
    pressed: {
        opacity: 0.6,
    },
    disabled: {
        opacity: 0.3,
    },
    value: {
        minWidth: 48,
        textAlign: 'center',
        fontFamily: fonts.bold,
        fontSize: 22,
        fontVariant: ['tabular-nums'],
        color: colors.text,
    },
    buttons: {
        marginTop: 14,
        flexDirection: 'row',
        gap: 12,
    },
});
