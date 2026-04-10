import { useState } from "react";
import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";
import { initialTasks } from "./data/tasks";

const App = () => {
  const [tasks, setTasks] = useState(initialTasks);

  const getNextId = (data) => {
    const maxId = data.reduce(
      (previous, current) =>
        previous && previous > current.id ? previous : current.id,
      0,
    );
    return maxId + 1;
  };

  // Add Task
  const handleAddTask = (newTask) => {
    setTasks([
      ...tasks,
      {
        id: getNextId(tasks),
        text: newTask,
        done: false,
      },
    ]);
  };
  // Delete task
  const handleDeleteTask = (id) => {
    const deleteTask = tasks.filter((task) => task.id !== id);
    setTasks(deleteTask);
  };

  const handleEditTask = (editTask) => {
    const editTasks = tasks.map((task) => {
      if (task.id === editTask.id) {
        return editTask;
      } else {
        return task;
      }
    });

    setTasks(editTasks);
  };

  return (
    <div>
      <h1>Prague itinerary</h1>
      <AddTask onAddTask={handleAddTask} />
      <TaskList
        tasks={tasks}
        onDelete={handleDeleteTask}
        onEdit={handleEditTask}
      />
    </div>
  );
};

export default App;
