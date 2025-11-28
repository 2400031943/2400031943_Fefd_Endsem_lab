import React from "react";
import { StudentLoginForm } from "./StudentLoginForm";
import { StudentRegistrationForm } from "./StudentRegistrationForm";

function App() {
  return (
    <div>
      <StudentLoginForm />
      <hr />
      <StudentRegistrationForm />
    </div>
  );
}

export default App;
