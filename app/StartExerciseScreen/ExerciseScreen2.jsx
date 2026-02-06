import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function ExerciseScreen() {
    const { type, exercises } = useLocalSearchParams();
    const parsedExercises = exercises ? JSON.parse(exercises) : [];

    const [currentIndex, setCurrentIndex] = useState(0);
    const [timeLeft, setTimeLeft] = useState(null);
    const [isFinished, setIsFinished] = useState(false);

    const currentExercise = parsedExercises[currentIndex];
    const intensity = currentExercise?.selectedIntensity;

    // ✅ set timer kapag nagbago ang exercise
    useEffect(() => {
        if (intensity?.duration) {
            setTimeLeft(intensity.duration.min); // start time
        }
    }, [currentIndex]);

    // ✅ countdown logic
    useEffect(() => {
        if (timeLeft === null) return;

        if (timeLeft === 0) {
            const timeout = setTimeout(() => {
                if (currentIndex < parsedExercises.length - 1) {
                    setCurrentIndex((prev) => prev + 1);
                } else {
                    setIsFinished(true); // 👈 tapos na
                }
            }, 1000);

            return () => clearTimeout(timeout);
        }

        const interval = setInterval(() => {
            setTimeLeft((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(interval);
    }, [timeLeft]);

    // ✅ kapag tapos na lahat
    if (isFinished) {
        return (
            <View style={styles.center}>
                <Text style={styles.doneText}>Workout Complete 🎉</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.modeText}>Mode: {type.toUpperCase()}</Text>

            <Text style={styles.progress}>
                Exercise {currentIndex + 1} / {parsedExercises.length}
            </Text>

            <View style={styles.exerciseCard}>
                <Text style={styles.exerciseName}>{currentExercise.name}</Text>

                <Text style={styles.exerciseDesc}>
                    {currentExercise.description}
                </Text>

                {intensity?.duration && (
                    <>
                        <Text style={styles.timerText}>⏱️ {timeLeft}s</Text>

                        <Text style={styles.intensityText}>
                            Target: {intensity.duration.min} –{' '}
                            {intensity.duration.max} sec
                        </Text>
                    </>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        justifyContent: 'center',
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    modeText: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
        textAlign: 'center',
    },
    progress: {
        textAlign: 'center',
        marginBottom: 20,
        color: '#555',
    },
    exerciseCard: {
        padding: 20,
        borderRadius: 12,
        backgroundColor: '#f2f2f2',
    },
    exerciseName: {
        fontSize: 20,
        fontWeight: '700',
        marginBottom: 8,
    },
    exerciseDesc: {
        fontSize: 14,
        color: '#555',
        marginBottom: 16,
    },
    timerText: {
        fontSize: 36,
        fontWeight: 'bold',
        textAlign: 'center',
        marginVertical: 10,
    },
    intensityText: {
        textAlign: 'center',
        color: '#333',
    },
    doneText: {
        fontSize: 22,
        fontWeight: 'bold',
    },
});
