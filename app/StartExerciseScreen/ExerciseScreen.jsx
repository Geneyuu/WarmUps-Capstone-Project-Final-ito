import { useLocalSearchParams } from 'expo-router';
import { Text, View } from 'react-native';

export default function ExerciseScreen() {
    const { type, exercises } = useLocalSearchParams();

    const parsedExercises = exercises ? JSON.parse(exercises) : [];

    return (
        <View style={{ padding: 20 }}>
            <Text style={{ fontSize: 18, marginBottom: 10 }}>Mode: {type}</Text>

            {parsedExercises.map((item) => (
                <Text key={item.key} style={{ fontSize: 16, marginBottom: 6 }}>
                    • {item.label}
                </Text>
            ))}
        </View>
    );
}
