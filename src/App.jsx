
import { useState, useEffect } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import "./App.css";

const API = "http://localhost:5000/api/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState("");
  const completedCount = tasks.filter((task) => task.completed).length;

  const request = async (url, options) => {
    const response = await fetch(url, options);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || `Request failed (${response.status})`);
    }

    return data;
  };

  // Get tasks
  const fetchTasks = async () => {
    try {
      const data = await request(API);
      const taskList = Array.isArray(data) ? data : data?.tasks;

      if (!Array.isArray(taskList)) {
        throw new Error("The server returned an invalid task list.");
      }

      setTasks(taskList);
      setError("");
    } catch (error) {
      setError(`Unable to load tasks: ${error.message}`);
    }
  };

  // Add task
  const addTask = async (task) => {
    try {
      const createdTask = await request(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(task)
      });

      setTasks((currentTasks) => [createdTask, ...currentTasks]);
      setError("");
      return true;
    } catch (error) {
      setError(`Unable to add task: ${error.message}`);
      return false;
    }
  };

  // Update task
  const updateTask = async (id, data) => {
    try {
      await request(`${API}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      await fetchTasks();
    } catch (error) {
      setError(error.message);
    }
  };

  // Delete task
  const deleteTask = async (id) => {
    if (!window.confirm("Delete this task?")) return;

    try {
      await request(`${API}/${id}`, {
        method: "DELETE"
      });
      await fetchTasks();
    } catch (error) {
      setError(error.message);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="app-container">

      <header>
        <h1>My To-Do List</h1>
        <p>Manage Your Daily Tasks</p>
      </header>

      <main>
        {error && <p className="error-message" role="alert">{error}</p>}

        <section className="card">
          <h2>Add New Task</h2>
          <TaskForm onAddTask={addTask} />
        </section>

        <section className="card">
          <TaskList
            tasks={tasks}
            onUpdate={updateTask}
            onDelete={deleteTask}
          />
        </section>

        <section className="card task-summary">
          <h2>Task Summary</h2>
          <div className="task-summary-counts">
            <p>Total: {tasks.length}</p>
            <p>Completed: {completedCount}</p>
            <p>Pending: {tasks.length - completedCount}</p>
          </div>
        </section>
      </main>

      <footer>
        MERN To-Do List
      </footer>

    </div>
  );
}

export default App;
