import AsyncStorage from '@react-native-async-storage/async-storage';

// Same keys as version 1, so data saved by the old app still loads.
export const KEYS = {
    exercises: 'EXERCISES_DATA',
    intensity: 'INTENSITY_VALUE',
    profileName: 'PROFILE_DATA',
    profileImage: 'PROFILE_IMAGE',
    hasSeenOnboarding: 'HAS_SEEN_ONBOARDING',
};

// Reads a saved value. Returns null if nothing is saved yet.
export async function loadItem(key) {
    try {
        const value = await AsyncStorage.getItem(key);
        return value === null ? null : JSON.parse(value);
    } catch (error) {
        console.log('Could not load', key, error);
        return null;
    }
}

export async function saveItem(key, value) {
    try {
        await AsyncStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.log('Could not save', key, error);
    }
}
