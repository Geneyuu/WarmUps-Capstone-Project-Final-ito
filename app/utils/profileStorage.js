import AsyncStorage from "@react-native-async-storage/async-storage";
const Key = 'PROFILE_DATA'

export const saveProfile = async (profile) => {
    await AsyncStorage.setItem(Key, JSON.stringify(profile))
}

export const loadProfile = async () => {
    const data = await AsyncStorage.getItem(Key);
    return data ? JSON.parse(data) : null;
}