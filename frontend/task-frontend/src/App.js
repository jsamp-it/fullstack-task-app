import { useState, useEffect } from "react";
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [filter, setFilter] = useState("all"); // all | completed | pending

  // Fetch tasks from backend
  const fetchTasks = () => {
    fetch("http://localhost:5000/tasks")
      .then(res => res.json())
      .then(data => setTasks(data))
      .catch(err => console.error("Error fetching tasks:", err));
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add a new task
  const handleAdd = () => {
    if (!newTask.trim()) return;
    fetch("http://localhost:5000/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTask }),
    })
      .then(() => {
        setNewTask("");
        fetchTasks();
      })
      .catch(err => console.error("Error adding task:", err));
  };

  // Toggle completed
  const handleToggle = (id) => {
    fetch(`http://localhost:5000/tasks/${id}`, { method: "PUT" })
      .then(() => fetchTasks())
      .catch(err => console.error("Error toggling task:", err));
  };

  // Delete task
  const handleDelete = (id) => {
    fetch(`http://localhost:5000/tasks/${id}`, { method: "DELETE" })
      .then(() => fetchTasks())
      .catch(err => console.error("Error deleting task:", err));
  };

  // Filter tasks
  const filteredTasks = tasks.filter(task => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true; // all
  });

  // Task count
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.completed).length;

  return (
    <div className="container">
      <h1>My Tasks</h1>

      <div className="input-area">
        <input
          type="text"
          placeholder="New task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button onClick={handleAdd}>Add</button>
      </div>

      <div className="filters">
        <button onClick={() => setFilter("all")} className={filter === "all" ? "active" : ""}>All</button>
        <button onClick={() => setFilter("completed")} className={filter === "completed" ? "active" : ""}>Completed</button>
        <button onClick={() => setFilter("pending")} className={filter === "pending" ? "active" : ""}>Pending</button>
      </div>

      <p>{totalTasks} tasks, {completedTasks} completed</p>

      <ul>
  {filteredTasks.length === 0 ? (
    <li>No tasks to show</li>
  ) : (
    filteredTasks.map(task => (
      <li key={task.id} className={task.completed ? "completed-task" : ""}>
        <span>{task.title}</span>
        <div>
          {!task.completed && (
            <button className="complete-btn" onClick={() => handleToggle(task.id)}>
              Complete
            </button>
          )}
          <button className="delete-btn" onClick={() => handleDelete(task.id)}>Delete</button>
        </div>
      </li>
    ))
  )}
</ul>

    </div>
  );
}

export default App;
