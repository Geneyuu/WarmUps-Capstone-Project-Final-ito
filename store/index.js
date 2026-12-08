import { configureStore } from '@reduxjs/toolkit';
import exercisesDataReducer from '@/store/slices/exercisesDataSlice';
import onBoardingReducer from '@/store/slices/onBoardingSlice';
import profileDataReducer from '@/store/slices/profileSlice';

const store = configureStore({
    // “Store, eto ang mga state ko
    // at eto kung sinong reducer ang bahala sa bawat isa.
    //this is mapping ng states sa reducers
    reducer: {
        exercisesData: exercisesDataReducer,
        profileData: profileDataReducer,
        onboarding: onBoardingReducer,
    },
});

export default store;
