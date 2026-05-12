import AsyncStorage from '@react-native-async-storage/async-storage';
import { setHasSeenOnboarding } from '../slices/onBoardingSlice';

const STORAGE_KEY = 'HAS_SEEN_ONBOARDING';

export const checkOnboardingStatus = () => async (dispatch) => {
    try {
        const value = await AsyncStorage.getItem(STORAGE_KEY);

        if (value === 'true') {
            dispatch(setHasSeenOnboarding(true));
        }
    } catch (error) {
        console.log('Error reading onboarding status', error);
    }
};

export const completeOnboarding = () => async (dispatch) => {
    try {
        await AsyncStorage.setItem(STORAGE_KEY, 'true');
        dispatch(setHasSeenOnboarding(true));
    } catch (error) {
        z``;
        console.log('Error saving onboarding status', error);
    }
};
