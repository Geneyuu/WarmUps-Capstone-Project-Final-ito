import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import {
    Alert,
    Modal,
    StatusBar,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import DropDownPicker from 'react-native-dropdown-picker';

const STORAGE_KEY = 'intensityValue';

const FirstTimeModal = () => {
    const [modalVisible, setModalVisible] = useState(false);
    const [difficulty, setDifficulty] = useState('beginner');
    const [open, setOpen] = useState(false);

    const difficultyItems = [
        { label: 'Beginner', value: 'beginner' },
        { label: 'Intermediate', value: 'intermediate' },
        { label: 'Advanced', value: 'advanced' },
    ];

    useEffect(() => {
        AsyncStorage.removeItem('intensityValue');
    }, []);

    // LOAD FROM ASYNCSTORAGE ON APP START
    useEffect(() => {
        const loadIntensity = async () => {
            try {
                const stored = await AsyncStorage.getItem(STORAGE_KEY);

                if (stored) {
                    setDifficulty(JSON.parse(stored));
                    setModalVisible(false);
                } else {
                    // first time user
                    setModalVisible(true);
                }
            } catch (e) {
                console.log('Load error:', e);
                setModalVisible(true);
            }
        };

        loadIntensity();
    }, []);

    //  SAVE TO ASYNCSTORAGE
    const handleSave = async () => {
        try {
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(difficulty));
            setModalVisible(false);
        } catch (e) {
            console.log('Save error:', e);
        }
    };

    return (
        <Modal
            transparent
            animationType="fade"
            visible={modalVisible}
            statusBarTranslucent
        >
            <StatusBar
                barStyle="dark-content"
                backgroundColor="rgba(0,0,0,0.5)"
            />

            {/* Overlay */}
            <View className="flex-1 bg-black/50 justify-center items-center">
                {/* Modal Card */}
                <View className="w-[80%] bg-white rounded-xl p-6 items-center">
                    <Text className="text-2xl font-norwester tracking-tight mb-3 text-center">
                        Let’s Get Started
                    </Text>

                    <Text className="text-sm text-center font-norwester text-gray-600 mb-5">
                        Please select your preference for performing the
                        Basketball Warm-Up Exercise:
                    </Text>

                    {/* Dropdown */}
                    <View className="w-full z-50 mb-5">
                        <DropDownPicker
                            open={open}
                            value={difficulty}
                            items={difficultyItems}
                            setOpen={setOpen}
                            setValue={setDifficulty}
                            onChangeValue={value => {
                                if (
                                    value === 'intermediate' ||
                                    value === 'advanced'
                                ) {
                                    Alert.alert(
                                        'Reminder',
                                        'This level is more intense. Make sure you are physically ready before proceeding.',
                                        [
                                            {
                                                text: 'Cancel',
                                                style: 'cancel',
                                                onPress: () => {
                                                    setDifficulty('beginner');
                                                },
                                            },
                                            {
                                                text: 'Proceed',
                                                onPress: () => {
                                                    setDifficulty(value);
                                                },
                                            },
                                        ],
                                    );
                                } else {
                                    setDifficulty(value);
                                }
                            }}
                            listMode="SCROLLVIEW"
                            zIndex={5000}
                            zIndexInverse={6000}
                            style={{
                                borderWidth: 2,
                                borderColor: '#888',
                            }}
                            listItemLabelStyle={{
                                fontFamily: 'Norwester',
                                fontSize: 14,
                            }}
                            selectedItemLabelStyle={{
                                fontFamily: 'Norwester',
                                fontSize: 14,
                            }}
                            labelStyle={{
                                fontFamily: 'Norwester',
                            }}
                            dropDownContainerStyle={{
                                borderWidth: 2,
                                borderColor: '#888',
                            }}
                        />
                    </View>

                    {/* Save Button */}
                    <TouchableOpacity
                        className="bg-black px-8 py-3 rounded-md mt-2"
                        onPress={handleSave}
                    >
                        <Text className="text-white text-sm font-norwester">
                            Save Preference
                        </Text>
                    </TouchableOpacity>

                    <Text className="text-[10px] font-norwester text-gray-500 text-center mt-6 mb-6 mx-5">
                        Note: You can later change the Warmup Intensity Level
                        anytime in the settings.
                    </Text>
                </View>
            </View>
        </Modal>
    );
};

export default FirstTimeModal;
