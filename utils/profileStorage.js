import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'PROFILE_DATA';

export const saveProfile = async (name) => {
    await AsyncStorage.setItem(KEY, JSON.stringify(name));
};

export const loadProfile = async () => {
    const data = await AsyncStorage.getItem(KEY);
    return data ? JSON.parse(data) : null;
};
