import { createSlice } from '@reduxjs/toolkit';

import { KEYS, saveItem } from '@/utils/storage';

const profileSlice = createSlice({
    name: 'profile',
    initialState: {
        name: '',
        image: null, // photo uri from the phone gallery
    },
    reducers: {
        setProfile: (state, action) => {
            state.name = action.payload.name;
            state.image = action.payload.image;
        },
    },
});

export const { setProfile } = profileSlice.actions;
export default profileSlice.reducer;

// Updates Redux, then saves to the phone
export const saveProfile = (profile) => async (dispatch) => {
    dispatch(setProfile(profile));
    await saveItem(KEYS.profileName, profile.name);
    await saveItem(KEYS.profileImage, profile.image);
};
