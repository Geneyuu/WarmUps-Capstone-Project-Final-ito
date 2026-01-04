import { createSlice } from "@reduxjs/toolkit";
import { exercises } from "../constants/exerciseData";

const exercisesDataSlice = createSlice({
  name: "exercisesData",
  initialState: {
    exercises,
  },
  reducers: {
    setExercises: (state, action) => {
      state.exercises = action.payload;
    },

    // // ✅ MANUAL EDIT ACTION
    // updateExerciseName: (state, action) => {
    //   const { id, name } = action.payload;
    //   const exercise = state.exercises.find(e => e.id === id);
    //   if (exercise) {
    //     exercise.name = name;
    //   }
    // },
  },
});

export const { setExercises } = exercisesDataSlice.actions;

export default exercisesDataSlice.reducer;