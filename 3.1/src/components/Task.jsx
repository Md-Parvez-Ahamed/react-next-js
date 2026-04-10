import { useState } from "react";

const Task = ({ task, onDelete, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  let taksconten;

  if (isEditing) {
    taksconten = (
      <>
        <input
          type="text"
          value={task.text}
          onChange={(e) => {
            onEdit({ ...task, text: e.target.value });
          }}
          name=""
          id=""
        />
        <button onClick={() => setIsEditing(false)}>save</button>
      </>
    );
  } else {
    taksconten = (
      <>
        {task.text}
        <button onClick={() => setIsEditing(true)}>Edit</button>
      </>
    );
  }

  return (
    <div>
      <li>
        <label htmlFor="">
          <input
            type="checkbox"
            name=""
            id=""
            checked={task.done}
            onChange={(e) => {
              onEdit({
                ...task,
                done: e.target.checked,
              });
            }}
          />

          {taksconten}
          <button onClick={() => onDelete(task.id)}>delete</button>
        </label>
      </li>
    </div>
  );
};

export default Task;
