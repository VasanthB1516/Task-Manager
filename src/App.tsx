import React from "react";
import TaskManager from "./pages/TaskManager";
import "./App.css";

const App: React.FC = () => {
  return (
    <div className="app-root">
      <TaskManager />
    </div>
  );
};

export default App;
