import Settings from "../common/components/Settings";
import Timer from "../common/components/Timer";
import Transport from "../features/transportButtons/Transport";

import Work from "../common/illustrations/Work";
import Rest from "../common/illustrations/Rest";
import "./App.css";

function App() {
  return (
    <>
      <Work />
      <div className="center-container">
        <Settings />
        <Timer />
        <Transport />
      </div>
      <Rest />
    </>
  );
}

export default App;
