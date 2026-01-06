import AsyncStorage from '@react-native-async-storage/async-storage';
import { setIntensityValue } from '../slices/exercisesDataSlice';

const STORAGE_KEY = 'INTENSITY_VALUE';

export const saveIntensityValue = intensity => async (dispatch, getState) => {
    try {
        const current =
            getState().exercisesData.intensityValue;

        if (current === intensity) return; // thunks rules para maavoid redundant saves

        dispatch(setIntensityValue(intensity));

        await AsyncStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(intensity)
        );
    } catch (e) {
        console.log('saveIntensityValue error:', e);
    }
};
