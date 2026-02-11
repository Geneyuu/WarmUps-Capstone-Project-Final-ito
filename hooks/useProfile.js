import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setImage, setName } from '../app/store/slices/profileSlice';
import { loadProfile, saveProfile } from '../app/utils/profileStorage';

const IMAGE_KEY = 'PROFILE_IMAGE';

const useProfile = () => {
    const dispatch = useDispatch();
    const userName = useSelector((state) => state.profileData.userName);

    useEffect(() => {
        const initProfile = async () => {
            const storedName = await loadProfile();
            const storedImage = await AsyncStorage.getItem(IMAGE_KEY);

            if (storedName) {
                dispatch(setName(storedName));
            } else {
                await saveProfile(userName);
            }

            if (storedImage) {
                dispatch(setImage(JSON.parse(storedImage)));
            }
        };

        initProfile();
    }, [dispatch]);

    return { userName };
};

export default useProfile;
