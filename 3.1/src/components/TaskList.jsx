import Task from "./Task";

const TaskList = ({ tasks, onDelete, onEdit }) => {
  return (
    <div>
      <ul>
        {tasks.map((task) => (
          <Task task={task} onDelete={onDelete} onEdit={onEdit} />
        ))}
      </ul>
    </div>
  );
};

export default TaskList;
