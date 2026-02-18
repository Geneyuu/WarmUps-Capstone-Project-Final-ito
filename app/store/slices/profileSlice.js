import { createSlice } from '@reduxjs/toolkit';

const profileSlice = createSlice({
    name: 'profileData',
    initialState: {
        userName: 'Set Your Name',
        profileImage: null,
    },
    reducers: {
        setName: (state, action) => {
            state.userName = action.payload;
        },
        setImage: (state, action) => {
            state.profileImage = action.payload;
        },
    },
});

export const { setName, setImage } = profileSlice.actions;
export default profileSlice.reducer;
