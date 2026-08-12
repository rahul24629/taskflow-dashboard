import { useNavigate } from "react-router-dom";

export default function TaskItem({ task, onToggle, onDelete }) {
  const navigate = useNavigate();

  const handleRowClick = (e) => {
    // don't navigate if the click came from the checkbox or delete button
    if (e.target.closest(".task-item__checkbox") || e.target.closest(".task-item__delete")) {
      return;
    }
    navigate(`/tasks/${task.id}`);
  };

  return (
    <li className="task-item" onClick={handleRowClick}>
      <input
        type="checkbox"
        className="task-item__checkbox"
        checked={task.completed}
        onChange={() => onToggle(task)}
      />
      <span className={`task-item__title ${task.completed ? "task-item__title--done" : ""}`}>
        {task.title}
      </span>
      <button
        className="task-item__delete"
        onClick={() => onDelete(task.id)}
        aria-label="delete task"
      >
        delete
      </button>
    </li>
  );
}
