import { createSlice } from '@reduxjs/toolkit';

import { exercises as defaultExercises } from '@/constants/exercises';
import { KEYS, saveItem } from '@/utils/storage';

const exercisesSlice = createSlice({
    name: 'exercises',
    initialState: {
        list: defaultExercises,
        intensity: null, // 'beginner', 'casual' or 'regular'. null until the user picks one.
    },
    reducers: {
        setExercises: (state, action) => {
            state.list = action.payload;
        },
        setIntensity: (state, action) => {
            state.intensity = action.payload;
        },
        setExerciseTimes: (state, action) => {
            const { id, intensity, duration, rest } = action.payload;
            const level = state.list.find((exercise) => exercise.id === id).intensity[intensity];
            level.duration.min = duration;
            level.restDuration.min = rest;
        },
    },
});

export const { setExercises, setIntensity, setExerciseTimes } = exercisesSlice.actions;
export default exercisesSlice.reducer;

// The functions below update Redux first, then save to the phone
// so the change is still there the next time the app opens.

export const saveIntensity = (intensity) => async (dispatch) => {
    dispatch(setIntensity(intensity));
    await saveItem(KEYS.intensity, intensity);
};

export const saveExerciseTimes = (times) => async (dispatch, getState) => {
    dispatch(setExerciseTimes(times));
    await saveItem(KEYS.exercises, getState().exercises.list);
};

export const resetExercises = () => async (dispatch) => {
    dispatch(setExercises(defaultExercises));
    await saveItem(KEYS.exercises, defaultExercises);
};
