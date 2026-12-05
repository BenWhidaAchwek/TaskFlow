
import { useState } from "react";
import "./AddTask.css";

function AddTask({ onAdd, onCancel }) {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("To Do");
  const [priority, setPriority] = useState("Medium");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) {
      alert("Please enter a task title.");
      return;
    }

    const newTask = {
      id: Date.now(),
      title,
      description,
      status,
      priority
    };

    onAdd(newTask);
  };

  return (
    <div className="add-task-container">
      <h2>Add a New Task</h2>

      <form onSubmit={handleSubmit}>

        <label>Task Title</label>
        <input
          type="text"
          placeholder="Enter task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <label>Description</label>
        <textarea
          placeholder="Enter task description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <label>Status</label>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option>To Do</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>

        <label>Priority</label>
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <div className="form-buttons">
          <button type="submit">Add Task</button>
          <button type="button" onClick={onCancel}>Cancel</button>
        </div>

      </form>
    </div>
  );
}

export default AddTask;
