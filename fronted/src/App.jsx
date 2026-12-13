import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");

  const API = "https://task-manager-mern-2u2h.onrender.com/tasks";

   const fetchTasks = async () => {
  try {
    const response = await fetch(API);

    if (!response.ok) {
      throw new Error("Failed to fetch tasks");
    }

    const data = await response.json();
    setTasks(data);

  } catch (err) {
    setError("Unable to fetch tasks.");
    console.log(err.message);
  }
};

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async () => {
  if (!title.trim()) {
    setError("Please enter a task!");
    return;
  }

  try {
    setError("");

    const response = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: title.trim() })
    });

    if (!response.ok) {
      throw new Error("Failed to add task");
    }

    setTitle("");
    await fetchTasks();

  } catch (err) {
    setError("Unable to add task. Please try again.");
    console.log(err.message);
  }
};

  const deleteTask = async (id) => {
  try {
    const response = await fetch(`${API}/${id}`, {
      method: "DELETE"
    });

    if (!response.ok) {
      throw new Error("Failed to delete task");
    }

    await fetchTasks();

  } catch (err) {
    setError("Unable to delete task. Please try again.");
    console.log(err.message);
  }
};

  const toggleTask = async (task) => {
  try {
    setError("");

    const response = await fetch(`${API}/${task._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        completed: !task.completed
      })
    });

    if (!response.ok) {
      throw new Error("Failed to update task status");
    }

    await fetchTasks();

  } catch (err) {
    setError("Unable to update task status. Please try again.");
    console.log(err.message);
  }
};
  const startEdit = (task) => {
  setEditingId(task._id);
  setEditTitle(task.title);
};

const saveEdit = async (id) => {
  if (!editTitle.trim()) {
    setError("Task cannot be empty!");
    return;
  }

  try {
    const response = await fetch(`${API}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        title: editTitle.trim()
      })
    });

    if (!response.ok) {
      throw new Error("Failed to update task");
    }

    setEditingId(null);
    setEditTitle("");
    setError("");
    await fetchTasks();

  } catch (err) {
    setError("Unable to update task. Please try again.");
    console.log(err.message);
  }
};

  return (
    <div className="container">
      <h1>Task Manager</h1>

      <div className="input-box">
        <input
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            setError("");
          }}
          placeholder="Enter your task"
        />
        {error && <p style={{ color: "red"}}
        >{error}</p>}
        <button onClick={addTask}>Add Task</button>
      </div>
<div>
  {tasks.map((task) => (
    <div className="task" key={task._id}>
      {editingId === task._id ? (
        <>
          <input
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
          />

          <button onClick={() => saveEdit(task._id)}>
            Save
          </button>

          <button onClick={() => {
            setEditingId(null);
            setError("");
          }}>
            Cancel
          </button>
        </>
      ) : (
        <>
          <span
            onClick={() => toggleTask(task)}
            style={{
              textDecoration: task.completed
                ? "line-through"
                : "none"
            }}
          >
            {task.title}
          </span>

          <button onClick={() => startEdit(task)}>
            Edit
          </button>

          <button onClick={() => deleteTask(task._id)}>
            Delete
          </button>
        </>
      )}
    </div>
  ))}
</div>
    </div>
  );
}

export default App;