import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    Alert,
    Modal,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import DraggableFlatList from 'react-native-draggable-flatlist';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import {
    heightPercentageToDP as hp,
    widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

const INITIAL_EXERCISES = [
    { key: 'upper', label: 'Upper Body Activation' },
    { key: 'lower', label: 'Lower Body Activation' },
    { key: 'dynamic', label: 'Dynamic Exercises' },
];

export default function StartModal({ isModalVisible, toggleModal }) {
    const router = useRouter();

    const [selected, setSelected] = useState('recommended');
    const [exerciseOrder, setExerciseOrder] = useState(INITIAL_EXERCISES);
    const [preferred, setPreferred] = useState(null);

    const handleStart = () => {
        let finalExercises = [];

        if (selected === 'recommended') {
            finalExercises = INITIAL_EXERCISES;
        }

        if (selected === 'custom') {
            finalExercises = exerciseOrder;
        }

        if (selected === 'preferred') {
            if (!preferred) {
                Alert.alert('Please select a preferred exercise');
                return;
            }

            finalExercises = INITIAL_EXERCISES.filter(
                (item) => item.key === preferred,
            );
        }

        toggleModal();

        router.push({
            pathname: '/StartExerciseScreen/ExerciseScreen',
            params: {
                type: selected,
                exercises: JSON.stringify(finalExercises),
            },
        });
    };

    return (
        <Modal visible={isModalVisible} transparent animationType="fade">
            <GestureHandlerRootView style={styles.flex}>
                <View className="flex-1 bg-black/40 justify-center items-center">
                    <View
                        className="bg-white rounded-2xl px-5 py-6"
                        style={styles.modal}
                    >
                        <TouchableOpacity
                            onPress={toggleModal}
                            className="absolute right-3 top-2"
                        >
                            <Ionicons name="close" size={24} color="#000" />
                        </TouchableOpacity>

                        <Text className="text-center my-5" style={styles.title}>
                            CHOOSE YOUR EXERCISE TYPE
                        </Text>

                        <OptionCard
                            title="RECOMMENDED (WHOLE BODY)"
                            desc="Balanced routine for full-body activation."
                            active={selected === 'recommended'}
                            onPress={() => {
                                setSelected('recommended');
                                setPreferred(null);
                            }}
                        />

                        <OptionCard
                            title="CUSTOM EXERCISE"
                            desc="Rearrange the order of exercises."
                            active={selected === 'custom'}
                            onPress={() => {
                                setSelected('custom');
                                setPreferred(null);
                            }}
                        />

                        {selected === 'custom' && (
                            <View className="mt-3">
                                <DraggableFlatList
                                    data={exerciseOrder}
                                    keyExtractor={(item) => item.key}
                                    onDragEnd={({ data }) =>
                                        setExerciseOrder(data)
                                    }
                                    renderItem={({ item, drag, isActive }) => (
                                        <TouchableOpacity
                                            onLongPress={drag}
                                            delayLongPress={0}
                                            className={`flex-row justify-between items-center p-3 mb-2 rounded-lg ${
                                                isActive
                                                    ? 'bg-neutral-200'
                                                    : 'bg-white border border-neutral-300'
                                            }`}
                                        >
                                            <Text style={styles.dragItemText}>
                                                {item.label}
                                            </Text>
                                            <Ionicons
                                                name="reorder-three"
                                                size={22}
                                                color="#6b7280"
                                            />
                                        </TouchableOpacity>
                                    )}
                                />
                            </View>
                        )}

                        <OptionCard
                            title="PREFERRED ONLY"
                            desc="Select one body part only."
                            active={selected === 'preferred'}
                            onPress={() => setSelected('preferred')}
                        />

                        {selected === 'preferred' && (
                            <View className="mt-4 ml-3">
                                <RadioChoice
                                    label="UPPER BODY"
                                    active={preferred === 'upper'}
                                    onPress={() => setPreferred('upper')}
                                />
                                <RadioChoice
                                    label="LOWER BODY"
                                    active={preferred === 'lower'}
                                    onPress={() => setPreferred('lower')}
                                />
                                <RadioChoice
                                    label="DYNAMIC"
                                    active={preferred === 'dynamic'}
                                    onPress={() => setPreferred('dynamic')}
                                />
                            </View>
                        )}

                        <TouchableOpacity
                            onPress={handleStart}
                            className="bg-black rounded-full items-center justify-center self-center mt-6"
                            style={styles.startBtn}
                        >
                            <Text style={styles.startText}>START EXERCISE</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </GestureHandlerRootView>
        </Modal>
    );
}

function OptionCard({ title, desc, active, onPress }) {
    return (
        <TouchableOpacity
            onPress={onPress}
            className={`flex-row p-4 mb-3 rounded-xl ${
                active
                    ? 'border-2 border-black bg-neutral-100'
                    : 'border border-neutral-300'
            }`}
        >
            <View className="mr-3 mt-1">
                <View
                    className={`w-5 h-5 rounded-full border-2 items-center justify-center ${
                        active ? 'border-black' : 'border-neutral-400'
                    }`}
                >
                    {active && (
                        <View className="w-2.5 h-2.5 rounded-full bg-black" />
                    )}
                </View>
            </View>

            <View className="flex-1">
                <Text style={styles.optionTitle}>{title}</Text>
                <Text style={styles.optionDesc}>{desc}</Text>
            </View>
        </TouchableOpacity>
    );
}

function RadioChoice({ label, active, onPress }) {
    return (
        <TouchableOpacity
            onPress={onPress}
            className="flex-row items-center mb-3"
        >
            <View
                className={`w-5 h-5 rounded-full border-2 mr-3 items-center justify-center ${
                    active ? 'border-black' : 'border-neutral-400'
                }`}
            >
                {active && (
                    <View className="w-2.5 h-2.5 rounded-full bg-black" />
                )}
            </View>
            <Text style={styles.radioLabel}>{label}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    flex: { flex: 1 },
    modal: { width: wp(88) },
    title: { fontFamily: 'Norwester', fontSize: hp(2.2) },
    optionTitle: { fontFamily: 'Norwester', fontSize: hp(1.7) },
    optionDesc: {
        fontFamily: 'Norwester',
        fontSize: hp(1.45),
        color: '#6b7280',
    },
    dragItemText: { fontFamily: 'Norwester', fontSize: hp(1.55) },
    radioLabel: { fontFamily: 'Norwester', fontSize: hp(1.7) },
    startBtn: { width: wp(40), height: hp(4.5) },
    startText: {
        fontFamily: 'Norwester',
        fontSize: hp(1.9),
        color: '#fff',
    },
});
