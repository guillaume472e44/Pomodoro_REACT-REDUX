import { useSelector, useDispatch } from "react-redux";
import { toggleSettings } from "../../features/settings/SettingsButtonsSlice";
import SettingsButtons from "../../features/settings/SettingsButtons";

export default function Settings() {
  const dispatch = useDispatch();
  let isVisible = useSelector((state) => state.settings.isVisible);
  const pomodoroState = useSelector((state) => state.manager.pomodoroState);

  function handleToggleSettings() {
    if (pomodoroState === "play") return;
    dispatch(toggleSettings());
  }

  return (
    <div className="settings-container">
      <h1 onClick={handleToggleSettings} className="title">
        <span>Pomodoro </span>
        <span className={`title__arrow ${isVisible ? "top" : "bottom"}`}>
          ↴
        </span>
      </h1>

      <div className={`settings ${isVisible ? "active" : ""} `}>
        <p className="subTitle">settings</p>
        <div className="settings-buttons-container">
          <SettingsButtons name={"Work Duration"} />
          <SettingsButtons name={"Rest Duration"} />
        </div>
        <SettingsButtons name={"Cycles"} />
        <span className="settings-bottom">( Set to 0 to infinite loop )</span>
      </div>
    </div>
  );
}
