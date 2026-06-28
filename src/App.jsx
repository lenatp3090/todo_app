import { useState, useEffect } from "react";
import "./App.css";
function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [priority, setPriority] = useState("low");

  // Load from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks"));
    if (saved) setTasks(saved);
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add Task
  const addTask = () => {
    if (task.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: task,
      completed: false,
      priority,
    };

    setTasks([...tasks, newTask]);
    setTask("");
  };

  // Delete Task
  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  // Toggle Complete
  const toggleComplete = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  // Edit
  const startEdit = (t) => {
    setTask(t.text);
    setPriority(t.priority);
    setEditId(t.id);
  };

  const saveEdit = () => {
    setTasks(
      tasks.map((t) =>
        t.id === editId ? { ...t, text: task, priority } : t
      )
    );
    setTask("");
    setEditId(null);
  };

  // Clear all
  const clearAll = () => setTasks([]);

  // Filters + Search
  const filteredTasks = tasks.filter((t) => {
    const matchFilter =
      filter === "all" ||
      (filter === "completed" && t.completed) ||
      (filter === "pending" && !t.completed);

    const matchSearch = t.text
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchFilter && matchSearch;
  });

  return (
  <div className="container">
    <h1>To-Do App 🚀</h1>

    <p>
      Total: {tasks.length} | Completed:{" "}
      {tasks.filter((t) => t.completed).length} | Pending:{" "}
      {tasks.filter((t) => !t.completed).length}
    </p>

    {/* INPUT */}
    <div className="input-box">
      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task"
      />

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      {editId ? (
        <button onClick={saveEdit}>Save</button>
      ) : (
        <button onClick={addTask}>Add</button>
      )}
    </div>

    {/* FILTERS */}
    <div className="filters">
      <button onClick={() => setFilter("all")}>All</button>
      <button onClick={() => setFilter("completed")}>Completed</button>
      <button onClick={() => setFilter("pending")}>Pending</button>
      <button onClick={clearAll}>Clear</button>
    </div>

    {/* TASK LIST */}
    <ul>
      {filteredTasks.map((t) => (
        <li key={t.id}>
          <div
            className="task-text"
            onClick={() => toggleComplete(t.id)}
          >
            <div className={t.completed ? "completed" : ""}>
              {t.text}
            </div>
            <div className="priority">Priority: {t.priority}</div>
          </div>

          <div className="actions">
            <button onClick={() => startEdit(t)}>Edit</button>
            <button onClick={() => deleteTask(t.id)}>Delete</button>
          </div>
        </li>
      ))}
    </ul>
  </div>
);
}

export default App;