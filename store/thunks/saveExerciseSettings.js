import AsyncStorage from '@react-native-async-storage/async-storage';
import { updateExerciseIntensityValue } from '@/store/slices/exercisesDataSlice';

const STORAGE_KEY = 'EXERCISES_DATA';

export const saveExerciseSettings =
    ({ id, intensity, field, value }) =>
    async (dispatch, getState) => {
        try {
            // Update the Redux state
            dispatch(
                updateExerciseIntensityValue({
                    id,
                    intensity,
                    field,
                    value,
                }),
            );

            // Get the updated exercises from state
            const { exercises } = getState().exercisesData;

            // Save to AsyncStorage
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(exercises));
        } catch (error) {
            console.error('Failed to save exercise settings:', error);
        }
    };
