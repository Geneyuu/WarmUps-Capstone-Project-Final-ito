import { configureStore } from '@reduxjs/toolkit';

import exercisesReducer from './exercisesSlice';
import profileReducer from './profileSlice';

// The app's global state. Screens read it with useSelector((state) => state.exercises)
const store = configureStore({
    reducer: {
        exercises: exercisesReducer,
        profile: profileReducer,
    },
});

export default store;
