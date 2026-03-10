import { createSlice } from "@reduxjs/toolkit";
import { stateManager } from "../logic/managerSlice";

const initialState = {
  workDuration: 25,
  restDuration: 5,
  cycles: 4,
  isVisible: false,
};

export const settings = createSlice({
  name: "settings",
  initialState,
  reducers: {
    workTimer: (state, action) => {
      action.payload === "+" ? state.workDuration++ : state.workDuration--;
      if (state.workDuration <= 1) state.workDuration = 1;
      if (state.workDuration >= 60) state.workDuration = 60;
    },
    restTimer: (state, action) => {
      action.payload === "+" ? state.restDuration++ : state.restDuration--;
      if (state.restDuration <= 1) state.restDuration = 1;
      if (state.restDuration >= 60) state.restDuration = 60;
    },
    cycleCounter: (state, action) => {
      action.payload === "+" ? state.cycles++ : state.cycles--;
      if (state.cycles <= 0) state.cycles = 0;
      if (state.cycles >= 99) state.cycles = 99;
    },
    toggleSettings: (state, action) => {
      state.isVisible = !state.isVisible;
    },
    reset: () => {
      return { ...initialState, isVisible: true };
    },
  },
  extraReducers: (builder) => {
    builder.addCase(stateManager, (state) => {
      state.isVisible = false;
    });
  },
});

export const { workTimer, restTimer, cycleCounter, reset, toggleSettings } =
  settings.actions;
export default settings.reducer;
