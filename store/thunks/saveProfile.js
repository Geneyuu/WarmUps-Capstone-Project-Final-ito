import AsyncStorage from '@react-native-async-storage/async-storage';
import { setName } from '@/store/slices/profileSlice';

const STORAGE_KEY = 'PROFILE_DATA';

export const saveProfile = (name) => async (dispatch, getState) => {
    try {
        dispatch(setName(name));

        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(name));
    } catch (error) {
        console.error('Failed to save profile:', error);
    }
};
