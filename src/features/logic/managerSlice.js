import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  pomodoroState: "off",
  actualSession: "work",
  cycles: null,
  infiniteLoop: false,
  chrono: {
    intervalID: undefined,
    work: null,
    rest: null,
    timer: null,
  },
};

export const manager = createSlice({
  name: "manager",
  initialState,
  reducers: {
    setting: (state, action) => {
      state.cycles = action.payload.cycles;
      if (action.payload.cycles === 0) state.infiniteLoop = true;
      state.chrono.work = action.payload.workDuration;
      state.chrono.rest = action.payload.restDuration;
      state.chrono.timer = action.payload.workDuration * 60;
    },
    stateManager: (state, action) => {
      state.pomodoroState = action.payload;
    },
    tick: (state, action) => {
      state.chrono.timer--;
    },
    updateTimer: (state, action) => {
      if (state.actualSession === "rest" && !state.infiniteLoop) state.cycles--;
      if (state.cycles > 0 || state.infiniteLoop) {
        state.actualSession === "work"
          ? ((state.actualSession = "rest"),
            (state.chrono.timer = state.chrono.rest * 60))
          : ((state.actualSession = "work"),
            (state.chrono.timer = state.chrono.work * 60));
      } else {
        clearInterval(state.chrono.intervalID);
        state.chrono.intervalID = undefined;
        state.pomodoroState = "off";
        state.actualSession = "work";
      }
    },
    pause: (state, action) => {
      state.chrono.intervalID && clearInterval(state.chrono.intervalID);
      state.chrono.intervalID = undefined;
    },
    stop: (state, action) => (
      clearInterval(state.chrono.intervalID), initialState
    ),
    setID: (state, action) => {
      state.chrono.intervalID = action.payload;
    },
  },
  extraReducers: (builder) => {},
});


export const { setting, stateManager, tick, updateTimer, pause, stop, setID } =
  manager.actions;
export default manager.reducer;
