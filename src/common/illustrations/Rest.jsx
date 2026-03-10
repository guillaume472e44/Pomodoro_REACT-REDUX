import { useSelector } from "react-redux";
import restIllustration from "../../assets/rest.png";

export default function Rest() {
  const pomodoroState = useSelector((state) => state.manager.pomodoroState);
  const actualSession = useSelector((state) => state.manager.actualSession);

  const state = pomodoroState !== "off" && actualSession === "rest";

  return (
    <div className={`illustration--rest ${state ? "rest" : ""} `}>
      <img src={restIllustration} alt="rest illustration" />
    </div>
  );
}
