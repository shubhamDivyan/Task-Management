import React, { useContext } from "react";
import { TaskContext } from "../context/TaskContext";
import TaskCard from "./TaskCard";

export default function KanbanBoard() {
  const { tasks, setTasks } = useContext(TaskContext);
  const statuses = ["To-Do", "In Progress", "Completed"];

  const deleteTask = (id) => setTasks(tasks.filter(t => t.id !== id));
  const updateTask = (task) => {
    const newTitle = prompt("New Title:", task.title);
    if(newTitle) setTasks(tasks.map(t => t.id === task.id ? {...t, title: newTitle} : t));
  };

  // Drag & Drop handlers
  const onDragStart = (e, taskId) => {
    e.dataTransfer.setData("taskId", taskId);
  };

  const onDrop = (e, status) => {
    const taskId = e.dataTransfer.getData("taskId");
    setTasks(tasks.map(t => t.id === parseInt(taskId) ? { ...t, status } : t));
  };

  const onDragOver = (e) => e.preventDefault(); // must prevent default

  return (
    <div className="board">
      {statuses.map(status => (
        <div
          key={status}
          className="column"
          onDrop={(e) => onDrop(e, status)}
          onDragOver={onDragOver}
        >
          <h2>{status}</h2>
          {tasks.filter(t => t.status === status).map(task =>
            <TaskCard
              key={task.id}
              task={task}
              onDelete={deleteTask}
              onUpdate={updateTask}
              onDragStart={onDragStart}
            />
          )}
        </div>
      ))}
    </div>
  );
}
