export interface Task {
  id: string;
  title: string;
  isCompleted: boolean;
}

export default class TaskModel {
  private tasks: Task[] = [];

  constructor() {
    const saved = localStorage.getItem("tasks");
    if (saved) {
      this.tasks = JSON.parse(saved);
    }
  }

  private save() {
    localStorage.setItem("tasks", JSON.stringify(this.tasks));
  }

  addTask(title: string) {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      isCompleted: false,
    };

    this.tasks.push(newTask);
    this.save();
    return newTask;
  }

  getTasks() {
    return this.tasks;
  }

  toggleTask(id: string) {
    this.tasks = this.tasks.map((task) =>
      id === task.id ? { ...task, isCompleted: !task.isCompleted } : task,
    );
    this.save();
  }

  updateTaskTitle(id: string, newTitle: string) {
    this.tasks = this.tasks.map((task) =>
      task.id === id ? { ...task, title: newTitle } : task,
    );
    this.save();
  }

  deleteTask(id: string) {
    this.tasks = this.tasks.filter((task) => id !== task.id);
    this.save();
  }
}
