
function TaskItem({ task, onUpdate, onDelete }) {

  const handleEdit = () => {
    const newTitle = prompt(
      "Enter new task title:",
      task.title
    );

    if (newTitle && newTitle.trim()) {
      onUpdate(task._id, {
        title: newTitle.trim()
      });
    }
  };

  return (
    <div className={`task-item ${task.completed ? "completed" : ""}`}>

      <div className="task-details">

        <h3>{task.title}</h3>

        <p>{task.description}</p>

        <span>
          Status: {task.completed ? "Completed" : "Pending"}
        </span>

      </div>

      <div className="task-actions">

        <button
          onClick={() =>
            onUpdate(task._id, {
              completed: !task.completed
            })
          }
        >
          {task.completed ? "Undo" : "Complete"}
        </button>

        <button onClick={handleEdit}>
          Edit
        </button>

        <button
          className="delete-btn"
          onClick={() => onDelete(task._id)}
        >
          Delete
        </button>

      </div>

    </div>
  );
}

export default TaskItem;
