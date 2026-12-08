import AsyncStorage from '@react-native-async-storage/async-storage';
const Key = 'INTENSITY_VALUE';

export const saveIntensityValue = async (intensityValue) => {
    await AsyncStorage.setItem(Key, JSON.stringify(intensityValue));
};

export const loadIntensityValue = async () => {
    const data = await AsyncStorage.getItem(Key);
    return data ? JSON.parse(data) : null;
};
