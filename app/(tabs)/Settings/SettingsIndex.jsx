import { useState } from 'react';
import {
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

const SettingsIndex = () => {
    const [exerciseOpen, setExerciseOpen] = useState(false);
    const [exerciseValue, setExerciseValue] = useState(null);

    const [intensityOpen, setIntensityOpen] = useState(false);
    const [intensityValue, setIntensityValue] = useState('beginner');

    const exerciseItems = [
        { label: 'Select an exercise...', value: null },
        { label: 'Jumping Jacks', value: 'jumping-jacks' },
        { label: 'High Knees', value: 'high-knees' },
        { label: 'Butt Kicks', value: 'butt-kicks' },
    ];

    const intensityItems = [
        { label: 'Beginner', value: 'beginner' },
        { label: 'Intermediate', value: 'intermediate' },
        { label: 'Advanced', value: 'advanced' },
    ];

    return (
        <View className="flex-1 bg-gray-100" style={styles.container}>
            {/* Header */}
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
                >
                    <Text className="font-norwester" style={styles.resetText}>
                        Reset to Default
                    </Text>
                </TouchableOpacity>
            </View>

            {/* Exercise Dropdown */}
            <View className="mb-4 z-50">
                <Text className="font-norwester mb-2" style={styles.label}>
                    Select an Exercise
                </Text>

                <DropDownPicker
                    open={exerciseOpen}
                    value={exerciseValue}
                    items={exerciseItems}
                    setOpen={setExerciseOpen}
                    setValue={setExerciseValue}
                    style={styles.dropdown}
                    textStyle={styles.dropdownText}
                    dropDownContainerStyle={styles.dropdownList}
                />
            </View>

            {/* Intensity Dropdown */}
            <View className="mb-4 z-40">
                <Text className="font-norwester mb-2" style={styles.label}>
                    Warm-Up Intensity
                </Text>

                <DropDownPicker
                    open={intensityOpen}
                    value={intensityValue}
                    items={intensityItems}
                    setOpen={setIntensityOpen}
                    setValue={setIntensityValue}
                    style={styles.dropdown}
                    textStyle={styles.dropdownText}
                    dropDownContainerStyle={styles.dropdownList}
                />
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Duration & Reps */}
                <View className="flex-row justify-between" style={styles.row}>
                    {/* Duration */}
                    <View style={styles.half}>
                        <Text
                            className="font-norwester mb-2"
                            style={styles.inputLabel}
                        >
                            Duration:
                        </Text>

                        <TextInput
                            placeholder="Enter Duration"
                            keyboardType="numeric"
                            className="bg-white border border-gray-300 rounded-lg font-norwester"
                            style={styles.input}
                        />

                        <Text
                            className="text-gray-700 font-norwester mt-1"
                            style={styles.reco}
                        >
                            Recommended Range: 20–40 seconds
                        </Text>

                        <TouchableOpacity
                            className="bg-gray-800 rounded-lg items-center mt-2"
                            style={styles.saveBtn}
                        >
                            <Text
                                className="text-white font-norwester"
                                style={styles.saveText}
                            >
                                Save Duration
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {/* Reps */}
                    <View style={styles.half}>
                        <Text
                            className="font-norwester mb-2"
                            style={styles.inputLabel}
                        >
                            Repetitions:
                        </Text>

                        <TextInput
                            placeholder="Enter Reps"
                            keyboardType="numeric"
                            className="bg-white border border-gray-300 rounded-lg font-norwester"
                            style={styles.input}
                        />

                        <Text
                            className="text-gray-700 font-norwester mt-1"
                            style={styles.reco}
                        >
                            Recommended Range: 10–20 reps
                        </Text>

                        <TouchableOpacity
                            className="bg-gray-800 rounded-lg items-center mt-2"
                            style={styles.saveBtn}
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

                {/* Rest Timer */}
                <Text className="font-norwester mb-2" style={styles.inputLabel}>
                    Rest Timer:
                </Text>

                <TextInput
                    placeholder="Enter Rest Duration"
                    keyboardType="numeric"
                    className="bg-white border border-gray-300 rounded-lg font-norwester"
                    style={styles.input}
                />

                <Text
                    className="text-gray-700 font-norwester mt-1"
                    style={styles.reco}
                >
                    Recommended Range: 10–30 seconds
                </Text>

                <TouchableOpacity
                    className="bg-gray-800 rounded-lg items-center mt-2"
                    style={styles.saveBtn}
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
