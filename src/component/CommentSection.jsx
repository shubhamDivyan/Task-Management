import React, { useState, useContext } from "react";
import { TaskContext } from "../context/TaskContext";

export default function CommentSection({ task }) {
  const { tasks, setTasks } = useContext(TaskContext);
  const [comment, setComment] = useState("");

  const addComment = () => {
    const updatedTasks = tasks.map(t => t.id === task.id
      ? { ...t, comments: [...(t.comments || []), comment] }
      : t
    );
    setTasks(updatedTasks);
    setComment("");
  };

  return (
    <div>
      {(task.comments || []).map((c, i) => <p key={i}>- {c}</p>)}
      <input value={comment} onChange={e => setComment(e.target.value)} placeholder="Add comment" />
      <button onClick={addComment}>Add Comment</button>
    </div>
  );
}
