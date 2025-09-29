import React, { useState, useContext } from "react";
import { TaskContext } from "../context/TaskContext";

export default function TaskForm() {
  const { tasks, setTasks } = useContext(TaskContext);
  const [newTask, setNewTask] = useState({
    title: "", description: "", dueDate: "", priority: "Low", status: "To-Do"
  });

  const addTask = () => {
    setTasks([...tasks, { ...newTask, id: Date.now(), comments: [] }]);
    setNewTask({ title: "", description: "", dueDate: "", priority: "Low", status: "To-Do" });
  };

  return (
    <div style={{ textAlign: "center", margin: "20px" }}>
      <input placeholder="Title" value={newTask.title} onChange={e => setNewTask({ ...newTask, title: e.target.value })} />
      <input placeholder="Description" value={newTask.description} onChange={e => setNewTask({ ...newTask, description: e.target.value })} />
      <input type="date" value={newTask.dueDate} onChange={e => setNewTask({ ...newTask, dueDate: e.target.value })} />
      <select value={newTask.priority} onChange={e => setNewTask({ ...newTask, priority: e.target.value })}>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>
      <select value={newTask.status} onChange={e => setNewTask({ ...newTask, status: e.target.value })}>
        <option>To-Do</option>
        <option>In Progress</option>
        <option>Completed</option>
      </select>
      <button className="add-btn" onClick={addTask}>Add Task</button>
    </div>
  );
}
