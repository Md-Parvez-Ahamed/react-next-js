export default function taskReducer(tasks, action) {
  switch (action.type) {
    case "addedTask": {
      return [
        ...tasks,
        {
          id: action.id,
          text: action.text,
          done: false,
        },
      ];
    }
    case "deleteTask": {
      return tasks.filter((task) => task.id !== action.id);
    }
    case "editTask": {
      return tasks.map((task) => {
        if (task.id === action.editTask.id) {
          return action.editTask;
        } else {
          return task;
        }
      });
    }
    default: {
      throw Error(`No action matched with ${action.type}`);
    }
  }
}
