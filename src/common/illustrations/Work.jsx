import { useSelector } from "react-redux";
import workIllustration from "../../assets/workInProgress.png";

export default function Work() {
  const pomodoroState = useSelector((state) => state.manager.pomodoroState);
  const actualSession = useSelector((state) => state.manager.actualSession);

  const state = pomodoroState !== "off" && actualSession === "work";

  return (
    <div className={`illustration--work ${state ? "work" : ""} `}>
      <img src={workIllustration} alt="work illustration" />
    </div>
  );
}
