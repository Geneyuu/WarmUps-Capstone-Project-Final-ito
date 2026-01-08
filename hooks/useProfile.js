import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setName } from '../app/store/slices/profileSlice';
import { loadProfile, saveProfile } from '../app/utils/profileStorage';

const useProfile = () => {
    const dispatch = useDispatch();
    const { userName } = useSelector(state => state.profileData);

    console.log("useProfile - userName from Redux:", userName)

    useEffect(() => {
        const initProfile = async () => {
            const storedProfile = await loadProfile();

            if (storedProfile?.userName) {
                dispatch(setName(storedProfile.userName));
            } else {
                await saveProfile(userName);
            }
        };

        initProfile();
    }, []);

    return { userName };
};

export default useProfile;

