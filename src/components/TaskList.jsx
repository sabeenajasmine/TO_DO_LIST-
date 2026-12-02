
import TaskItem from "./TaskItem";

function TaskList({ tasks, onUpdate, onDelete }) {

  return (
    <div className="task-list">

      <h2>My Tasks</h2>

      {tasks.length === 0 ? (

        <p className="empty-message">
          No tasks available. Add your first task!
        </p>

      ) : (

        tasks.map((task) => (

          <TaskItem
            key={task._id}
            task={task}
            onUpdate={onUpdate}
            onDelete={onDelete}
          />

        ))

      )}

    </div>
  );
}

export default TaskList;
