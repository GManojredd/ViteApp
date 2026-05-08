import { useState } from "react";

import Employee from "./components/Team";
import { TeamMembers } from "./data/Data";

function App() {
  // const [count, setCount] = useState(0);

  return (
    <div>
      <h1>This is my team</h1>
      {TeamMembers.map((member) => (
        <Employee name={member.name} age={member.age} />
      ))}
      {/* <Employee name="manu" age="19" />
      <Employee name="janu" age="20" />
      <Employee name="anu" age="30" /> */}
    </div>
  );
}

export default App;
