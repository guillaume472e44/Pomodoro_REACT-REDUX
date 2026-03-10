import { useDispatch, useSelector } from "react-redux";
import { startPressButtons, stopPressButtons } from "./handleClicks";

export default function SettingsButtons({ name }) {
  const settings = useSelector((state) => state.settings);
  const dispatch = useDispatch();
  const formatName = name
    .charAt(0)
    .toLowerCase()
    .concat(name.slice(1))
    .replace(" ", "");

  return (
    <div className="settings-buttons">
      <p> {name} </p>
      <button
        onMouseDown={() =>
          dispatch(startPressButtons({ type: `${name}`, sign: "-" }))
        }
        onMouseUp={stopPressButtons}
        onMouseLeave={stopPressButtons}
      >
        -
      </button>
      <span className="settings-results">
        {settings[formatName]} {name !== "Cycles" && "min"}
      </span>
      <button
        onMouseDown={() =>
          dispatch(startPressButtons({ type: `${name}`, sign: "+" }))
        }
        onMouseUp={stopPressButtons}
        onMouseLeave={stopPressButtons}
      >
        +
      </button>
    </div>
  );
}
