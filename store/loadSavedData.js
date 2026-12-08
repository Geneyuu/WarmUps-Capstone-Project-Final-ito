import { loadItem, KEYS } from '@/utils/storage';
import { setExercises, setIntensity } from './exercisesSlice';
import { setProfile } from './profileSlice';

// Runs once when the app opens: reads everything saved on the phone into Redux.
// Returns true if the user already finished onboarding.
export const loadSavedData = () => async (dispatch) => {
    const exercises = await loadItem(KEYS.exercises);
    const intensity = await loadItem(KEYS.intensity);
    const name = await loadItem(KEYS.profileName);
    const image = await loadItem(KEYS.profileImage);
    const hasSeenOnboarding = await loadItem(KEYS.hasSeenOnboarding);

    if (exercises) {
        dispatch(setExercises(exercises));
    }
    if (intensity) {
        dispatch(setIntensity(intensity));
    }
    dispatch(setProfile({ name: name ?? '', image }));

    return hasSeenOnboarding === true;
};
