import { useState } from "react";

const AddTask = ({ onAddTask }) => {
  const [task, setTask] = useState("");

  const handleOnChange = (e) => {
    e.preventDefault();
    setTask(e.target.value);
  };
  return (
    <div>
      <input
        type="text"
        name="addTask"
        onChange={handleOnChange}
        value={task}
      />
      <button
        onClick={() => {
          onAddTask(task);
          setTask("");
        }}
      >
        Add a new task
      </button>
    </div>
  );
};

export default AddTask;
