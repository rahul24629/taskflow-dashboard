import { useOutletContext } from "react-router-dom";
import Header from "../components/Header";
import AddTaskForm from "../components/AddTaskForm";
import TaskItem from "../components/TaskItem";

export default function Dashboard() {
  const { tasks, loading, error, adding, loadTasks, handleAdd, handleToggle, handleDelete } =
    useOutletContext();

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="dashboard">
      <Header completedCount={completedCount} totalCount={tasks.length} />

      <AddTaskForm onAdd={handleAdd} submitting={adding} />

      {loading && (
        <div className="state-box">
          <div className="spinner" />
          <p>Loading tasks...</p>
        </div>
      )}

      {!loading && error && (
        <div className="state-box">
          <p>{error}</p>
          <button onClick={loadTasks}>Retry</button>
        </div>
      )}

      {!loading && !error && tasks.length === 0 && (
        <div className="state-box">
          <p>No tasks yet. Add one above to get started 🎉</p>
        </div>
      )}

      {!loading && !error && tasks.length > 0 && (
        <ul className="task-list">
          {tasks.map((task) => (
            <TaskItem key={task.id} task={task} onToggle={handleToggle} onDelete={handleDelete} />
          ))}
        </ul>
      )}
    </div>
  );
}
