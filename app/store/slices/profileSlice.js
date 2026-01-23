import { createSlice } from '@reduxjs/toolkit';

const profileSlice = createSlice({
    name: 'profileData',
    initialState: {
        userName: 'Eugene Escario',
    },
    reducers: {
        setName: (state, action) => {
            state.userName = action.payload;
        },
    },
});

export const { setName } = profileSlice.actions;
export default profileSlice.reducer;
