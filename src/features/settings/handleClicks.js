import { workTimer, restTimer, cycleCounter } from "./SettingsButtonsSlice";
let intervalRef = null;
let timeOutRef = null;

const handleClick = (obj) => {
  return (dispatch, getState) => {
    switch (obj.type) {
      case "Work Duration":
        dispatch(workTimer(obj.sign));
        break;
      case "Rest Duration":
        dispatch(restTimer(obj.sign));
        break;
      case "Cycles":
        dispatch(cycleCounter(obj.sign));
        break;
    }
  };
};

export function startPressButtons(obj) {
  return (dispatch, getState) => {
    if (intervalRef && timeOutRef) return;

    if (!timeOutRef) {
      timeOutRef = setTimeout(() => {
        clearInterval(intervalRef);
        intervalRef = null;
        intervalRef = setInterval(() => {
          dispatch(handleClick(obj));
        }, 10);
      }, 1000);
    }

    intervalRef = setInterval(() => {
      dispatch(handleClick(obj));
    }, 100);

    dispatch(handleClick(obj));
  };
}

export function stopPressButtons() {
  if (intervalRef) {
    clearInterval(intervalRef);
    intervalRef = null;
  }
  if (timeOutRef) {
    clearTimeout(timeOutRef);
    timeOutRef = null;
  }
}
