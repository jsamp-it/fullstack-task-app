const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 5000;
const mysql = require("mysql2");

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "jsampoleo123", 
  database: "task_app",
});

db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
    return;
  }
  console.log("Connected to MySQL database");
});


// Root route
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// GET all tasks
app.get("/tasks", (req, res) => {
  db.query("SELECT * FROM tasks", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// POST a new task
app.post("/tasks", (req, res) => {
  const { title } = req.body;

  db.query(
    "INSERT INTO tasks (title, completed) VALUES (?, false)",
    [title],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        id: result.insertId,
        title,
        completed: false,
      });
    }
  );
});

// PUT to toggle completion
app.put("/tasks/:id", (req, res) => {
  const { id } = req.params;

  db.query(
    "UPDATE tasks SET completed = NOT completed WHERE id = ?",
    [id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Task updated" });
    }
  );
});

// DELETE a task
app.delete("/tasks/:id", (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM tasks WHERE id = ?", [id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Task deleted" });
  });
});
