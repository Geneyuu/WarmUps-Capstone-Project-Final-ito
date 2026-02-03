import { useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function ExerciseScreen() {
    const { type, exercises } = useLocalSearchParams();
    const parsedExercises = exercises ? JSON.parse(exercises) : [];

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.modeText}>Mode: {type.toUpperCase()}</Text>

            {parsedExercises.map((item) => {
                const intensity = item.selectedIntensity;
                return (
                    <View key={item.id} style={styles.exerciseCard}>
                        <Text style={styles.exerciseName}>{item.name}</Text>
                        <Text style={styles.exerciseDesc}>
                            {item.description}
                        </Text>

                        {intensity && (
                            <View style={styles.intensityContainer}>
                                {intensity.duration && (
                                    <Text style={styles.intensityText}>
                                        Duration: {intensity.duration.min} -{' '}
                                        {intensity.duration.max} sec
                                    </Text>
                                )}

                                {intensity.repetitions && (
                                    <Text style={styles.intensityText}>
                                        Repetitions: {intensity.repetitions.min}{' '}
                                        - {intensity.repetitions.max}{' '}
                                        {intensity.recommendedRepetition}
                                    </Text>
                                )}

                                {intensity.restDuration && (
                                    <Text style={styles.intensityText}>
                                        Rest: {intensity.restDuration.min} -{' '}
                                        {intensity.restDuration.max} sec
                                    </Text>
                                )}
                            </View>
                        )}
                    </View>
                );
            })}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { padding: 20 },
    modeText: { fontSize: 18, marginBottom: 10, fontWeight: 'bold' },
    exerciseCard: {
        marginBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#ddd',
        paddingBottom: 10,
    },
    exerciseName: { fontSize: 16, fontWeight: '600' },
    exerciseDesc: { fontSize: 14, color: '#555', marginBottom: 6 },
    intensityContainer: { marginTop: 6 },
    intensityText: { fontSize: 14, color: '#333' },
});

//test
