import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setName } from '../app/store/slices/profileSlice';
import { loadProfile, saveProfile } from '../app/utils/profileStorage';

const useProfile = () => {
    const dispatch = useDispatch();
    const userName = useSelector(state => state.profileData.userName);

    useEffect(() => {
        const initProfile = async () => {
            const storedName = await loadProfile();

            if (storedName) {
                dispatch(setName(storedName));
            } else {
                await saveProfile(userName);
            }
        };

        initProfile();
    }, [dispatch]);

    return { userName };
};

export default useProfile;
