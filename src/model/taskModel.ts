export interface Task {
  id: string;
  title: string;
  completed: boolean;
}

export default class TaskModel {
  private tasks: Task[];

  constructor() {
    this.tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
  }

  private save() {
    localStorage.setItem("tasks", JSON.stringify(this.tasks));
  }

  addTask(title: string) {
    const newTask: Task = { id: crypto.randomUUID(), title, completed: false };
    this.tasks.push(newTask);
    this.save();
    return newTask;
  }

  getTasks() {
    return this.tasks;
  }
}
