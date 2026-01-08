import AsyncStorage from '@react-native-async-storage/async-storage';
import { exercises } from '../../constants/exerciseData';
import { resetExercisesData } from '../slices/exercisesDataSlice';

const EXERCISES_STORAGE_KEY = 'EXERCISES_DATA';

export const resetExercisesDataToDefault = () => async dispatch => {
    try {
        const stored = await AsyncStorage.getItem(EXERCISES_STORAGE_KEY);

        // if already default, do nothing
        if (stored && stored === JSON.stringify(exercises)) {
            return;
        }

        //  overwrite with default (brand new)
        await AsyncStorage.setItem(
            EXERCISES_STORAGE_KEY,
            JSON.stringify(exercises),
        );

        // reset redux
        dispatch(resetExercisesData());
    } catch (e) {
        console.log(e);
    }
};
