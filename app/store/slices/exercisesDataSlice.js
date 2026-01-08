import { createSlice } from '@reduxjs/toolkit';
import { exercises } from '../../constants/exerciseData';

const exercisesDataSlice = createSlice({
    name: 'exercisesData',
    initialState: {
        intensityValue: null,
        exercises,
    },
    reducers: {
        setExercises: (state, action) => {
            state.exercises = action.payload;
        },

        // MANUAL EDIT ACTION
        // updateExerciseName: (state, action) => {
        //   const { id, name } = action.payload;
        //   const exercise = state.exercises.find(e => e.id === id);
        //   if (exercise) {
        //     exercise.name = name;
        //   }
        // },
        setIntensityValue: (state, action) => {
            state.intensityValue = action.payload;
        },

        updateExerciseIntensityValue: (state, action) => {
            const { id, intensity, field, value } = action.payload;

            const exercise = state.exercises.find(e => e.id === id);
            if (!exercise) return;

            if (!exercise.intensity[intensity]) return;

            // field = 'duration' | 'repetitions' | 'restDuration'
            exercise.intensity[intensity][field].min = Number(value);
        },
    },
});

export const { setExercises, setIntensityValue, updateExerciseIntensityValue } =
    exercisesDataSlice.actions;

export default exercisesDataSlice.reducer;
