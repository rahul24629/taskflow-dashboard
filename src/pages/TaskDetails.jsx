import { useEffect, useState } from "react";
import { useNavigate, useParams, useOutletContext } from "react-router-dom";
import { getTodo } from "../api/todos";

export default function TaskDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tasks, handleDelete } = useOutletContext();

  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // if the task is already in memory (came from the dashboard list) just
    // use that instead of hitting the network again. this also covers
    // locally-created tasks that don't actually exist on jsonplaceholder
    const fromState = tasks.find((t) => String(t.id) === id);
    if (fromState) {
      setTask(fromState);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    getTodo(id)
      .then((data) => setTask(data))
      .catch(() => setError("Couldn't load this task."))
      .finally(() => setLoading(false));
  }, [id, tasks]);

  const onDelete = () => {
    handleDelete(task.id);
    navigate("/");
  };

  if (loading) {
    return (
      <div className="task-details">
        <div className="state-box">
          <div className="spinner" />
          <p>Loading task...</p>
        </div>
      </div>
    );
  }

  if (error || !task) {
    return (
      <div className="task-details">
        <div className="state-box">
          <p>{error || "Task not found."}</p>
          <button onClick={() => navigate("/")}>Back to Dashboard</button>
        </div>
      </div>
    );
  }

  return (
    <div className="task-details">
      <button className="back-btn" onClick={() => navigate("/")}>
        ← Back
      </button>

      <div className="task-details__card">
        <h2>{task.title}</h2>

        <dl>
          <dt>Task ID</dt>
          <dd>{task.id}</dd>

          <dt>User ID</dt>
          <dd>{task.userId}</dd>

          <dt>Status</dt>
          <dd>
            <span className={`badge ${task.completed ? "badge--done" : "badge--pending"}`}>
              {task.completed ? "Completed" : "Pending"}
            </span>
          </dd>

          <dt>Description</dt>
          <dd>No description was provided for this task.</dd>
        </dl>

        <button className="delete-btn" onClick={onDelete}>
          Delete Task
        </button>
      </div>
    </div>
  );
}
