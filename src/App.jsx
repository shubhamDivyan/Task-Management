import React from "react";
import DarkModeToggle from "./component/DarkModeToggle";
import TaskForm from "./component/TaskForm";
import KanbanBoard from "./component/KanbanBoard";
import { TaskProvider } from "./context/TaskContext";
// import TaskForm from "../components/TaskForm";
// import KanbanBoard from "./components/KanbanBoard";
// import DarkModeToggle from "./components/DarkModeToggle";

export default function App() {
  return (
    <TaskProvider>
      <header className="app-header">
        <h1>TaskMaster</h1>
      </header>
      {/* <DarkModeToggle />
      <TaskForm />
      <KanbanBoard /> */}

      <DarkModeToggle/>
      <TaskForm/>
      <KanbanBoard/>
    </TaskProvider>

  );
}
