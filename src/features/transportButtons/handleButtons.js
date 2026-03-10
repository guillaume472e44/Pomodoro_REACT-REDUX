import { setting, stateManager, pause, stop } from "../logic/managerSlice";
import { chrono } from "../logic/chrono";
import { reset } from "../settings/SettingsButtonsSlice";

export function handlePlayPause(settings) {
  return (dispatch, getState) => {
    if (getState().manager.pomodoroState === "off") {
      dispatch(setting(settings));
      dispatch(stateManager("play"));
      dispatch(chrono());
    } else if (getState().manager.pomodoroState === "play") {
      dispatch(stateManager("pause"));
      dispatch(pause());
    } else if (getState().manager.pomodoroState === "pause") {
      dispatch(stateManager("play"));
      dispatch(chrono());
    }
  };
}

export function handleStopReset(e) {
  return (dispatch, getState) => {
    if (e.currentTarget.textContent === "Stop") {
      dispatch(stop());
    } else if (e.currentTarget.textContent === "Reset") {
      dispatch(reset());
      dispatch(stop());
    }
  };
}
