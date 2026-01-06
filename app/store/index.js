import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './slices/counterSlice';
import exercisesDataReducer from './slices/exercisesDataSlice';
import profileDataReducer from './slices/profileSlice';

const store = configureStore({
  // “Store, eto ang mga state ko
// at eto kung sinong reducer ang bahala sa bawat isa.
//this is mapping ng states sa reducers 
  reducer: {
    counter: counterReducer,
    exercisesData: exercisesDataReducer,
    profileData: profileDataReducer,
  },
})

export default store;
