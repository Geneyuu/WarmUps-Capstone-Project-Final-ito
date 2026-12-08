import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    hasSeenOnboarding: false,
};

const onboardingSlice = createSlice({
    name: 'onboarding',
    initialState,
    reducers: {
        setHasSeenOnboarding: (state, action) => {
            state.hasSeenOnboarding = action.payload;
        },
    },
});

export const { setHasSeenOnboarding } = onboardingSlice.actions;
export default onboardingSlice.reducer;
