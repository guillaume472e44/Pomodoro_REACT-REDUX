import { useSelector } from "react-redux";
import formatValues from "../utils/formatValues";

export default function Timer() {
  const chrono = useSelector((state) => state.manager.chrono);
  const state = useSelector((state) => state.manager);

  const formatedValues = formatValues(chrono, state.actualSession);

  return (
    <>
      <div
        className={`progress-bar ${state.pomodoroState}`}
        aria-valuenow={
          chrono.timer && `${formatedValues.minute}:${formatedValues.seconde}`
        }
        style={{
          "--progressValue": `${!chrono.timer ? 0 : formatedValues.percent}%`,
        }}
      ></div>
      <p className="pomodoroState">
        {state.pomodoroState !== "off" && state.actualSession}
      </p>
    </>
  );
}
