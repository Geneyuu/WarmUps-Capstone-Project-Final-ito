import { createSlice } from "@reduxjs/toolkit";
import { exercises } from "../../constants/exerciseData";

const exercisesDataSlice = createSlice({
  name: "exercisesData",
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
    }
  },
});

export const { setExercises, setIntensityValue } = exercisesDataSlice.actions;

export default exercisesDataSlice.reducer;