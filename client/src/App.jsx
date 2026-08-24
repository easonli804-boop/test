import { useEffect, useMemo, useState } from "react";
import { api } from "./api.js";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [apiOnline, setApiOnline] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        await api.health();
        const data = await api.listTasks();
        if (!cancelled) {
          setTasks(data);
          setApiOnline(true);
        }
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const remaining = useMemo(
    () => tasks.filter((task) => !task.done).length,
    [tasks]
  );

  async function handleAdd(event) {
    event.preventDefault();
    const value = title.trim();
    if (!value) return;
    setError(null);
    try {
      const task = await api.addTask(value);
      setTasks((prev) => [task, ...prev]);
      setTitle("");
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleToggle(task) {
    setError(null);
    try {
      const updated = await api.toggleTask(task.id, !task.done);
      setTasks((prev) => prev.map((t) => (t.id === task.id ? updated : t)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleRemove(task) {
    setError(null);
    try {
      await api.removeTask(task.id);
      setTasks((prev) => prev.filter((t) => t.id !== task.id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="app">
      <div className="card">
        <header className="header">
          <div>
            <h1>Tasks</h1>
            <p className="subtitle">
              A full-stack demo running on the Cloud Agent environment
            </p>
          </div>
          <span className={`status ${apiOnline ? "online" : "offline"}`}>
            <span className="dot" />
            {apiOnline ? "API online" : "API offline"}
          </span>
        </header>

        <form className="composer" onSubmit={handleAdd}>
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Add a new task…"
            aria-label="Task title"
          />
          <button type="submit">Add</button>
        </form>

        {error && <div className="error">{error}</div>}

        {loading ? (
          <p className="muted">Loading tasks…</p>
        ) : tasks.length === 0 ? (
          <p className="muted">No tasks yet. Add your first one above.</p>
        ) : (
          <ul className="list">
            {tasks.map((task) => (
              <li key={task.id} className={task.done ? "done" : ""}>
                <label>
                  <input
                    type="checkbox"
                    checked={task.done}
                    onChange={() => handleToggle(task)}
                  />
                  <span className="task-title">{task.title}</span>
                </label>
                <button
                  className="remove"
                  onClick={() => handleRemove(task)}
                  aria-label={`Delete ${task.title}`}
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        )}

        <footer className="footer">
          <span>{remaining} remaining</span>
          <span>{tasks.length} total</span>
        </footer>
      </div>
    </div>
  );
}
