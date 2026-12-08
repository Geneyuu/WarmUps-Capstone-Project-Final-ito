import { useRouter } from 'expo-router';
import { Info, RotateCcw } from 'lucide-react-native';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';

import Button from '@/components/Button';
import EditTimerModal from '@/components/EditTimerModal';
import ExerciseRow from '@/components/ExerciseRow';
import IntensityOption from '@/components/IntensityOption';
import { intensityLevels } from '@/constants/intensity';
import { colors, textStyles } from '@/constants/theme';
import { resetExercises, saveIntensity } from '@/store/exercisesSlice';
import { getTimes } from '@/utils/exercises';

export default function SettingsScreen() {
    const router = useRouter();
    const dispatch = useDispatch();
    const exercises = useSelector((state) => state.exercises.list);
    const intensity = useSelector((state) => state.exercises.intensity) ?? 'beginner';
    const [editingExercise, setEditingExercise] = useState(null);

    const sortedExercises = [...exercises].sort((a, b) => a.name.localeCompare(b.name));

    function handleLevelPress(level) {
        if (level.id === intensity) return;

        Alert.alert(`Switch to ${level.label}?`, level.description, [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Switch', onPress: () => dispatch(saveIntensity(level.id)) },
        ]);
    }

    function handleReset() {
        Alert.alert('Reset all timers?', 'Every exercise goes back to its default work and rest time. This cannot be undone.', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Reset', style: 'destructive', onPress: () => dispatch(resetExercises()) },
        ]);
    }

    return (
        <SafeAreaView edges={['top']} style={styles.screen}>
            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                <Text style={textStyles.title}>Settings</Text>

                <Text style={styles.sectionTitle}>Warm-up level</Text>
                <Text style={styles.sectionText}>Changes the timers and video speed of every exercise.</Text>
                {intensityLevels.map((level) => (
                    <IntensityOption key={level.id} level={level} isSelected={level.id === intensity} onPress={() => handleLevelPress(level)} />
                ))}

                <Text style={styles.sectionTitle}>Exercise timers</Text>
                <Text style={styles.sectionText}>Tap an exercise to change its work and rest time for your level.</Text>
                {sortedExercises.map((exercise) => {
                    const times = getTimes(exercise, intensity);
                    return <ExerciseRow key={exercise.id} exercise={exercise} subtitle={`${times.duration}s work · ${times.rest}s rest`} onPress={() => setEditingExercise(exercise)} />;
                })}

                <Button title="Reset all timers" icon={RotateCcw} variant="secondary" onPress={handleReset} style={styles.resetButton} />
                <Button title="About us" icon={Info} variant="secondary" onPress={() => router.push('/about')} style={styles.aboutButton} />
            </ScrollView>

            {editingExercise && <EditTimerModal exercise={editingExercise} intensity={intensity} onClose={() => setEditingExercise(null)} />}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: colors.background,
    },
    content: {
        padding: 20,
        paddingBottom: 120, // room for the floating tab bar
    },
    sectionTitle: {
        ...textStyles.heading,
        marginTop: 28,
    },
    sectionText: {
        ...textStyles.caption,
        marginTop: 2,
        marginBottom: 12,
    },
    resetButton: {
        marginTop: 16,
    },
    aboutButton: {
        marginTop: 10,
    },
});
