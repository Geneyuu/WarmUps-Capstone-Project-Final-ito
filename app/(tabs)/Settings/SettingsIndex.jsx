import { useEffect, useState } from 'react';
import {
    Alert,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import DropDownPicker from 'react-native-dropdown-picker';
import {
    heightPercentageToDP as hp,
    widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { useDispatch, useSelector } from 'react-redux';

import { exercises as exercisesConstant } from '../../constants/exerciseData';
import { saveIntensityValue } from '../../store/thunks/intensityAction';
import { resetExercisesDataToDefault } from '../../store/thunks/resetExercisesDataToDefault';
import { saveExerciseSettings } from '../../store/thunks/saveExerciseSettings';

const SettingsIndex = () => {
    const dispatch = useDispatch();
    const { exercises, intensityValue } = useSelector(
        state => state.exercisesData,
    );

    const [exerciseOpen, setExerciseOpen] = useState(false);
    const [exerciseValue, setExerciseValue] = useState(null);
    const [intensityOpen, setIntensityOpen] = useState(false);

    const [localIntensity, setLocalIntensity] = useState(intensityValue);

    useEffect(() => {
        setLocalIntensity(intensityValue);
    }, [intensityValue]);

    const [durationValue, setDurationValue] = useState('');
    const [repsValue, setRepsValue] = useState('');
    const [restValue, setRestValue] = useState('');

    const showExercisesValues = (exerciseId, intensity) => {
        if (!exerciseId || !intensity) {
            setDurationValue('');
            setRepsValue('');
            setRestValue('');
            return;
        }

        const reduxExercise = exercises.find(e => e.id === exerciseId);
        if (!reduxExercise) return;

        const reduxData = reduxExercise.intensity[intensity];
        if (!reduxData) return;

        setDurationValue(`${reduxData.duration.min}`);
        setRepsValue(`${reduxData.repetitions.min}`);
        setRestValue(`${reduxData.restDuration.min}`);
    };

    const getRange = field => {
        if (!exerciseValue || !intensityValue) return null;

        const exercise = exercisesConstant.find(e => e.id === exerciseValue);
        if (!exercise) return null;

        return exercise.intensity[intensityValue]?.[field] ?? null;
    };

    const isInvalidValue = (value, field) => {
        if (value === '' || value === null) return true;

        const range = getRange(field);
        if (!range) return true;

        const num = Number(value);
        if (isNaN(num)) return true;

        return num < range.min || num > range.max;
    };

    const handleSaveValue = (field, value) => {
        if (!exerciseValue || !intensityValue) return;
        if (isInvalidValue(value, field)) return;

        dispatch(
            saveExerciseSettings({
                id: exerciseValue,
                intensity: intensityValue,
                field,
                value,
            }),
        );
    };

    const confirmSave = (label, field, value) => {
        Alert.alert(
            `Save ${label}`,
            `Are you sure you want to save this ${label.toLowerCase()} value?`,
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Save',
                    onPress: () => handleSaveValue(field, value),
                },
            ],
            { cancelable: true },
        );
    };

    const confirmIntensityChange = async nextValue => {
        let title = '';
        let message = '';

        if (nextValue === 'intermediate') {
            title = 'Switching to Intermediate';
            message =
                "You're about to move to the Intermediate level.\n\n" +
                'Please make sure you already have a basic understanding of proper form and techniques.';
        }

        if (nextValue === 'advanced') {
            title = 'Switching to Advanced ‼';
            message =
                "You're about to switch to the Advanced level.\n\n" +
                'This level is more intense and requires good control.';
        }

        if (Platform.OS === 'web') {
            const confirmed = window.confirm(`${title}\n\n${message}`);
            if (confirmed) {
                setLocalIntensity(nextValue);
                dispatch(saveIntensityValue(nextValue));
                showExercisesValues(exerciseValue, nextValue);
            } else {
                setLocalIntensity(intensityValue);
            }
        } else {
            Alert.alert(
                title,
                message,
                [
                    {
                        text: 'Cancel',
                        style: 'cancel',
                        onPress: () => setLocalIntensity(intensityValue),
                    },
                    {
                        text: 'Proceed',
                        style: 'destructive',
                        onPress: () => {
                            setLocalIntensity(nextValue);
                            dispatch(saveIntensityValue(nextValue));
                            showExercisesValues(exerciseValue, nextValue);
                        },
                    },
                ],
                { cancelable: true },
            );
        }
    };

    const exerciseItems = [
        { label: 'Select an exercise...', value: null },
        ...exercises.map(exercise => ({
            label: exercise.name,
            value: exercise.id,
        })),
    ];

    const intensityItems = [
        { label: 'Beginner', value: 'beginner' },
        { label: 'Intermediate', value: 'intermediate' },
        { label: 'Advanced', value: 'advanced' },
    ];

    /* ---------------- UI ---------------- */

    return (
        <View className="flex-1 bg-gray-100" style={styles.container}>
            {/* HEADER */}
            <View
                className="flex-row items-center justify-between"
                style={styles.header}
            >
                <Text className="font-norwester" style={styles.title}>
                    Settings
                </Text>

                <TouchableOpacity
                    className="border border-black rounded-lg"
                    style={styles.resetBtn}
                    onPress={() =>
                        Alert.alert(
                            'Reset to Default',
                            'This action cannot be undone. Are you sure you want to reset all exercise settings?',
                            [
                                { text: 'Cancel', style: 'cancel' },
                                {
                                    text: 'Reset',
                                    style: 'destructive',
                                    onPress: () => {
                                        dispatch(resetExercisesDataToDefault());
                                        setExerciseValue(null);
                                        setDurationValue('');
                                        setRepsValue('');
                                        setRestValue('');
                                    },
                                },
                            ],
                            { cancelable: true },
                        )
                    }
                >
                    <Text className="font-norwester" style={styles.resetText}>
                        Reset to Default
                    </Text>
                </TouchableOpacity>
            </View>

            {/* EXERCISE DROPDOWN */}
            <View className="mb-4 z-50">
                <Text className="font-norwester mb-2" style={styles.label}>
                    Select an Exercise
                </Text>

                <DropDownPicker
                    open={exerciseOpen}
                    value={exerciseValue}
                    items={exerciseItems}
                    setOpen={setExerciseOpen}
                    setValue={callback => {
                        const nextValue = callback(exerciseValue);
                        setExerciseValue(nextValue);
                        showExercisesValues(nextValue, intensityValue);
                    }}
                    style={styles.dropdown}
                    textStyle={styles.dropdownText}
                    dropDownContainerStyle={styles.dropdownList}
                    listMode="SCROLLVIEW"
                />
            </View>

            {/* INTENSITY DROPDOWN */}
            <View className="mb-4 z-40">
                <Text className="font-norwester mb-2" style={styles.label}>
                    Warm-Up Intensity
                </Text>

                <DropDownPicker
                    open={intensityOpen}
                    value={localIntensity}
                    items={intensityItems}
                    setOpen={setIntensityOpen}
                    setValue={callback => {
                        const nextValue = callback(intensityValue);
                        if (!nextValue || nextValue === intensityValue) return;

                        if (nextValue === 'beginner') {
                            dispatch(saveIntensityValue(nextValue));
                            showExercisesValues(exerciseValue, nextValue);
                            return;
                        }

                        setLocalIntensity(nextValue);
                        confirmIntensityChange(nextValue);
                    }}
                    style={styles.dropdown}
                    textStyle={styles.dropdownText}
                    dropDownContainerStyle={styles.dropdownList}
                    listMode="SCROLLVIEW"
                />
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
                {/* DURATION & REPS */}
                <View className="flex-row justify-between" style={styles.row}>
                    {/* DURATION */}
                    <View style={styles.half}>
                        <Text
                            className="font-norwester mb-2"
                            style={styles.inputLabel}
                        >
                            Duration:
                        </Text>

                        <TextInput
                            value={durationValue}
                            onChangeText={setDurationValue}
                            keyboardType="numeric"
                            className="bg-white border border-gray-300 rounded-lg font-norwester"
                            style={styles.input}
                        />

                        <Text
                            className="font-norwester mt-1"
                            style={[
                                styles.reco,
                                isInvalidValue(durationValue, 'duration') && {
                                    color: 'red',
                                },
                            ]}
                        >
                            Recommended Range:{' '}
                            {getRange('duration')
                                ? `${getRange('duration').min}–${getRange('duration').max} seconds`
                                : '—'}
                        </Text>

                        <TouchableOpacity
                            disabled={isInvalidValue(durationValue, 'duration')}
                            className="bg-gray-800 rounded-lg items-center mt-2"
                            style={[
                                styles.saveBtn,
                                isInvalidValue(durationValue, 'duration') && {
                                    opacity: 0.5,
                                },
                            ]}
                            onPress={() =>
                                confirmSave(
                                    'Duration',
                                    'duration',
                                    durationValue,
                                )
                            }
                        >
                            <Text
                                className="text-white font-norwester"
                                style={styles.saveText}
                            >
                                Save Duration
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {/* REPS */}
                    <View style={styles.half}>
                        <Text
                            className="font-norwester mb-2"
                            style={styles.inputLabel}
                        >
                            Repetitions:
                        </Text>

                        <TextInput
                            value={repsValue}
                            onChangeText={setRepsValue}
                            keyboardType="numeric"
                            className="bg-white border border-gray-300 rounded-lg font-norwester"
                            style={styles.input}
                        />

                        <Text
                            className="font-norwester mt-1"
                            style={[
                                styles.reco,
                                isInvalidValue(repsValue, 'repetitions') && {
                                    color: 'red',
                                },
                            ]}
                        >
                            Recommended Range:{' '}
                            {getRange('repetitions')
                                ? `${getRange('repetitions').min}–${getRange('repetitions').max} reps`
                                : '—'}
                        </Text>

                        <TouchableOpacity
                            disabled={isInvalidValue(repsValue, 'repetitions')}
                            className="bg-gray-800 rounded-lg items-center mt-2"
                            style={[
                                styles.saveBtn,
                                isInvalidValue(repsValue, 'repetitions') && {
                                    opacity: 0.5,
                                },
                            ]}
                            onPress={() =>
                                confirmSave(
                                    'Repetitions',
                                    'repetitions',
                                    repsValue,
                                )
                            }
                        >
                            <Text
                                className="text-white font-norwester"
                                style={styles.saveText}
                            >
                                Save Repetitions
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* REST TIMER */}
                <Text className="font-norwester mb-2" style={styles.inputLabel}>
                    Rest Timer:
                </Text>

                <TextInput
                    value={restValue}
                    onChangeText={setRestValue}
                    keyboardType="numeric"
                    className="bg-white border border-gray-300 rounded-lg font-norwester"
                    style={styles.input}
                />

                <Text
                    className="font-norwester mt-1"
                    style={[
                        styles.reco,
                        isInvalidValue(restValue, 'restDuration') && {
                            color: 'red',
                        },
                    ]}
                >
                    Recommended Range:{' '}
                    {getRange('restDuration')
                        ? `${getRange('restDuration').min}–${getRange('restDuration').max} seconds`
                        : '—'}
                </Text>

                <TouchableOpacity
                    disabled={isInvalidValue(restValue, 'restDuration')}
                    className="bg-gray-800 rounded-lg items-center mt-2"
                    style={[
                        styles.saveBtn,
                        isInvalidValue(restValue, 'restDuration') && {
                            opacity: 0.5,
                        },
                    ]}
                    onPress={() =>
                        confirmSave('Rest Timer', 'restDuration', restValue)
                    }
                >
                    <Text
                        className="text-white font-norwester"
                        style={styles.saveText}
                    >
                        Save Rest Timer
                    </Text>
                </TouchableOpacity>
            </ScrollView>
        </View>
    );
};

export default SettingsIndex;

const styles = StyleSheet.create({
    container: {
        padding: wp(5),
    },
    header: {
        marginVertical: hp(5),
    },
    title: {
        fontSize: wp(8),
    },
    resetBtn: {
        paddingHorizontal: wp(4),
        paddingVertical: hp(1),
    },
    resetText: {
        fontSize: wp(3.5),
    },
    label: {
        fontSize: wp(4.5),
    },
    dropdown: {
        borderWidth: 2,
        borderColor: '#000',
        borderRadius: wp(2),
    },
    dropdownText: {
        fontSize: wp(4.2),
        fontFamily: 'Norwester',
    },
    dropdownList: {
        borderWidth: 1,
        borderColor: '#ccc',
    },
    row: {
        marginBottom: hp(2),
    },
    half: {
        width: '48%',
    },
    inputLabel: {
        fontSize: wp(4),
    },
    input: {
        height: hp(6.5),
        paddingHorizontal: wp(2),
        fontSize: wp(3.7),
    },
    reco: {
        fontSize: wp(2.4),
    },
    saveBtn: {
        paddingVertical: hp(1.5),
    },
    saveText: {
        fontSize: wp(3.5),
    },
});
