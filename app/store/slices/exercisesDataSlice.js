import { createSlice } from '@reduxjs/toolkit';
import { exercises } from '../../constants/exerciseData';

const initialState = {
    intensityValue: null,
    exercises,
};

const exercisesDataSlice = createSlice({
    name: 'exercisesData',
    initialState,
    reducers: {
        setExercises: (state, action) => {
            state.exercises = action.payload;
        },
        setIntensityValue: (state, action) => {
            state.intensityValue = action.payload;
        },
        updateExerciseIntensityValue: (state, action) => {
            const { id, intensity, field, value } = action.payload;

            const exercise = state.exercises.find((e) => e.id === id);
            if (!exercise) return;
            if (!exercise.intensity[intensity]) return;

            exercise.intensity[intensity][field].min = Number(value);
        },
        resetExercisesData: (state) => {
            state.exercises = initialState.exercises;
        },
    },
});

export const {
    setExercises,
    setIntensityValue,
    updateExerciseIntensityValue,
    resetExercisesData,
} = exercisesDataSlice.actions;

export default exercisesDataSlice.reducer;
//testing
//testing
