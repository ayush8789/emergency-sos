import React from "react";
import EmergencySOS from "./EmergencySOS";
import EmergencyDashboard from "./EmergencyDashboard";

function App() {
  return (
    <div>
      <EmergencySOS />
      <hr style={{ margin:"20px 0" }} />
      <EmergencyDashboard />
    </div>
  );
}

export default App;
