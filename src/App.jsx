import { useEffect, useState } from "react";
import { Routes, Route, Outlet } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import TaskDetails from "./pages/TaskDetails";
import { getTodos, createTodo, updateTodo, deleteTodo } from "./api/todos";

function Layout() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [adding, setAdding] = useState(false);

  const loadTasks = () => {
    setLoading(true);
    setError(null);
    getTodos(10)
      .then((data) => setTasks(data))
      .catch(() => setError("Couldn't load tasks. Please try again."))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleAdd = (title) => {
    setAdding(true);
    createTodo(title)
      .then((newTask) => {
        const localId = Date.now();
        setTasks((prev) => [{ ...newTask, id: localId }, ...prev]);
      })
      .catch(() => setError("Couldn't add the task. Please try again."))
      .finally(() => setAdding(false));
  };

  const handleToggle = (task) => {
    const nextCompleted = !task.completed;
    setTasks((prev) =>
      prev.map((t) => (t.id === task.id ? { ...t, completed: nextCompleted } : t))
    );
    updateTodo(task.id, { completed: nextCompleted }).catch(() => {
      setTasks((prev) =>
        prev.map((t) => (t.id === task.id ? { ...t, completed: task.completed } : t))
      );
    });
  };

  const handleDelete = (id) => {
    const previous = tasks;
    setTasks((prev) => prev.filter((t) => t.id !== id));
    deleteTodo(id).catch(() => setTasks(previous));
  };

  return (
    <Outlet
      context={{ tasks, loading, error, adding, loadTasks, handleAdd, handleToggle, handleDelete }}
    />
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/tasks/:id" element={<TaskDetails />} />
      </Route>
    </Routes>
  );
}
