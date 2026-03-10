import { tick, updateTimer, setID } from "./managerSlice";

export const chrono = (action) => {
  return (dispatch, getState) => {
    if (getState().manager.chrono.intervalID) return;

    const intervalID = setInterval(() => {
      dispatch(tick());
      getState().manager.chrono.timer === 0 && dispatch(updateTimer());
    }, 1000);

    dispatch(setID(intervalID));
    dispatch(tick());
  };
};
