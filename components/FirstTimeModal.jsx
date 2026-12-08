import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { Modal, StatusBar, Text, TouchableOpacity, View } from 'react-native';
import DropDownPicker from 'react-native-dropdown-picker';
import { useDispatch } from 'react-redux';
import useIntensityData from '@/hooks/useIntensityData';
import { saveIntensityValue } from '@/store/thunks/intensityAction';

const STORAGE_KEY = 'INTENSITY_VALUE';

const FirstTimeModal = () => {
    const dispatch = useDispatch();
    const [modalVisible, setModalVisible] = useState(false);
    const [difficulty, setDifficulty] = useState('beginner');
    const [open, setOpen] = useState(false);

    const difficultyItems = [
        {
            label: 'Beginner – I rarely play. I do not warm up at all before playing and I have no idea what a proper warm-up looks like.',
            value: 'beginner',
        },
        {
            label: 'Casual – I play occasionally. I sometimes do a quick warm-up, like a minute of stretching, but it is very minimal and not a proper structured routine.',
            value: 'casual',
        },
        {
            label: 'Regular – I play frequently and I already have my own set of warm-up exercises that I follow before every game, but I am not certain if my routine is correct or proper.',
            value: 'regular',
        },
    ];

    useIntensityData();

    useEffect(() => {
        const checkFirstLaunch = async () => {
            try {
                const stored = await AsyncStorage.getItem(STORAGE_KEY);
                if (!stored) {
                    setModalVisible(true);
                } else {
                    setDifficulty(JSON.parse(stored));
                }
            } catch (e) {
                console.log('AsyncStorage error:', e);
                setModalVisible(false);
            }
        };

        checkFirstLaunch();
    }, []);

    const handleSave = () => {
        dispatch(saveIntensityValue(difficulty)); // save to Redux + AsyncStorage
        setModalVisible(false);
    };

    return (
        <Modal transparent animationType="fade" visible={modalVisible} statusBarTranslucent>
            <StatusBar barStyle="dark-content" backgroundColor="rgba(0,0,0,0.5)" />

            <View className="flex-1 items-center justify-center bg-black/50">
                <View className="w-[80%] items-center rounded-xl bg-white p-6">
                    <Text className="mb-3 text-center font-norwester text-2xl">Let’s Get Started</Text>

                    <Text style={{ fontFamily: 'Karla-SemiBold', letterSpacing: -0.5 }} className="mb-5 text-center font-norwester text-sm text-gray-600">
                        Please select your Warmups intensity level for performing the Basketball Warm-Up Exercise:
                    </Text>

                    {/* Dropdown Picker */}
                    <View className="z-50 mb-5 w-full">
                        <DropDownPicker
                            open={open}
                            value={difficulty}
                            items={difficultyItems.map((item) => ({ label: item.value, value: item.value }))}
                            setOpen={setOpen}
                            setValue={setDifficulty}
                            // onChangeValue={(value) => {
                            //     if (value === 'intermediate' || value === 'advanced') {
                            //         Alert.alert('Reminder', 'This level is more intense. Make sure you are physically ready before proceeding.', [
                            //             { text: 'Cancel', style: 'cancel', onPress: () => setDifficulty('beginner') },
                            //             { text: 'Proceed', onPress: () => setDifficulty(value) },
                            //         ]);
                            //     } else {
                            //         setDifficulty(value);
                            //     }
                            // }}
                            onChangeValue={(value) => {
                                setDifficulty(value);
                            }}
                            listMode="SCROLLVIEW"
                            zIndex={5000}
                            zIndexInverse={6000}
                            style={{ borderWidth: 2, borderColor: '#888' }}
                            listItemLabelStyle={{ fontFamily: 'Norwester', fontSize: 13, lineHeight: 18 }}
                            selectedItemLabelStyle={{ fontFamily: 'Norwester', fontSize: 14 }}
                            labelStyle={{ fontFamily: 'Norwester' }}
                            dropDownContainerStyle={{ borderWidth: 2, borderColor: '#888' }}
                        />

                        {/* Dynamic description */}
                        <Text style={{ fontFamily: 'Karla-SemiBold', letterSpacing: -0.8, marginLeft: 8, marginTop: 6, color: 'red', width: '100%' }} className="mt-1 text-left text-xs">
                            {difficultyItems.find((item) => item.value === difficulty)?.label}
                        </Text>
                    </View>

                    <TouchableOpacity className="mt-2 rounded-md bg-black px-8 py-3" onPress={handleSave}>
                        <Text className="font-norwester text-sm text-white">Save Preference</Text>
                    </TouchableOpacity>

                    <Text style={{ fontFamily: 'Karla-SemiBold', letterSpacing: -0.5 }} className="mt-6 text-center font-norwester text-[9px] text-gray-500">
                        Note: You can later change the Warm-up Intensity Level anytime in the settings as you consistently use the application and develop better familiarity with the warm-up routines.
                    </Text>
                </View>
            </View>
        </Modal>
    );
};

export default FirstTimeModal;
