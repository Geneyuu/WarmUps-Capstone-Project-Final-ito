import { createSlice } from "@reduxjs/toolkit";
import { exercises } from "../constants/exerciseData";

const exercisesDataSlice = createSlice({
  name: "exercisesData",
  initialState: {
    exercises
  },
  reducers: {
    setExercises: (state, action) => {
      state.exercises = action.payload;
    },
  },
});

export const { setExercises } = exercisesDataSlice.actions;
export default exercisesDataSlice.reducer;