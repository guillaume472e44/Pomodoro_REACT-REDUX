import { useSelector, useDispatch } from "react-redux";
import { handlePlayPause, handleStopReset } from "./handleButtons";

export default function Transport() {
  const dispatch = useDispatch();
  const settings = useSelector((state) => state.settings);
  const pomodoro = useSelector((state) => state.manager);
  const displayBtnText =
    pomodoro.pomodoroState === "off" || pomodoro.pomodoroState === "pause";

  return (
    <div
      className={`bottom-container ${
        pomodoro.pomodoroState === "play" ? "active" : ""
      } `}
    >
      <button
        onClick={() => dispatch(handlePlayPause(settings))}
        className="playAndPause"
      >
        {displayBtnText ? "Play" : "Pause"}
      </button>
      <button
        onClick={(e) => dispatch(handleStopReset(e))}
        className={`resetAndStop ${
          (!displayBtnText || settings.isVisible) && "active"
        } `}
      >
        {displayBtnText ? "Reset" : "Stop"}
      </button>
    </div>
  );
}
