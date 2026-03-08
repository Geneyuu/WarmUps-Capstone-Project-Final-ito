import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { Modal, StatusBar, Text, TouchableOpacity, View } from 'react-native';
import DropDownPicker from 'react-native-dropdown-picker';
import { useDispatch } from 'react-redux';
import useIntensityData from '../../hooks/useIntensityData';
import { saveIntensityValue } from '../store/thunks/intensityAction';

const STORAGE_KEY = 'INTENSITY_VALUE';

const FirstTimeModal = () => {
    const dispatch = useDispatch();
    const [modalVisible, setModalVisible] = useState(false);
    const [difficulty, setDifficulty] = useState('beginner');
    const [open, setOpen] = useState(false);

    const difficultyItems = [
        {
            label: 'Beginner – Refers to users who have little or no knowledge about the proper way of performing basketball warm-up exercises and usually play basketball without doing structured warm-ups',
            value: 'beginner',
        },
        {
            label: 'Intermediate – Refers to users who sometimes perform warm-up exercises before playing basketball, but their routines are inconsistent and often lack proper structure.',
            value: 'intermediate',
        },
        {
            label: 'Advanced – Refers to users who are knowledgeable about proper basketball warm-up exercises and consistently perform structured warm-ups, typically athletes or players who have received guidance somewhere or from training.',
            value: 'advanced',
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

            <View className="flex-1 bg-black/50 justify-center items-center">
                <View className="w-[80%] bg-white rounded-xl p-6 items-center">
                    <Text className="text-2xl font-norwester mb-3 text-center">Let’s Get Started</Text>

                    <Text style={{ fontFamily: 'Karla-SemiBold', letterSpacing: -0.5 }} className="text-sm text-center font-norwester text-gray-600 mb-5">
                        Please select your Warmups intensity level for performing the Basketball Warm-Up Exercise:
                    </Text>

                    {/* Dropdown Picker */}
                    <View className="w-full z-50 mb-5">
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
                        <Text style={{ fontFamily: 'Karla-SemiBold', letterSpacing: -0.8, marginLeft: 8, marginTop: 6, color: 'red', width: '90%' }} className="text-xs   mt-1 text-justify">
                            {difficultyItems.find((item) => item.value === difficulty)?.label}
                        </Text>
                    </View>

                    <TouchableOpacity className="bg-black px-8 py-3 rounded-md mt-2" onPress={handleSave}>
                        <Text className="text-white text-sm font-norwester">Save Preference</Text>
                    </TouchableOpacity>

                    <Text style={{ fontFamily: 'Karla-SemiBold', letterSpacing: -0.5 }} className="text-[9px]  font-norwester text-gray-500 text-center mt-6">
                        Note: You can later change the Warm-up Intensity Level anytime in the settings as you consistently use the application and develop better familiarity with the warm-up routines.
                    </Text>
                </View>
            </View>
        </Modal>
    );
};

export default FirstTimeModal;
