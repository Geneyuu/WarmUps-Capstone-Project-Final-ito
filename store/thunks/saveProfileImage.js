import AsyncStorage from '@react-native-async-storage/async-storage';
import { setImage } from '@/store/slices/profileSlice';

const IMAGE_KEY = 'PROFILE_IMAGE';

export const saveProfileImage = (imageUri) => async (dispatch) => {
    try {
        dispatch(setImage(imageUri));

        await AsyncStorage.setItem(IMAGE_KEY, JSON.stringify(imageUri));
    } catch (error) {
        console.error('Failed to save image:', error);
    }
};
