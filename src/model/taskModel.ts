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

    // to test this, add this static data to the localStorage
    // [
    //   { id: "171265", title: "Buy groceries", isCompleted: false },
    //   { id: "928374", title: "Finish MVC lesson", isCompleted: true },
    // ]
  }

  private save() {
    localStorage.setItem("tasks", JSON.stringify(this.tasks));
  }

  addTask(title: string) {
    const newTask = { id: crypto.randomUUID(), title, isCompleted: false };
    this.tasks.push(newTask);
    this.save();
    return newTask;
  }

  toggleTask(id: string) {
    this.tasks = this.tasks.map((task) =>
      task.id === id ? { ...task, isCompleted: !task.isCompleted } : task,
    );
    this.save();
  }

  deleteTask(id: string) {
    this.tasks = this.tasks.filter((task) => task.id !== id);
    this.save();
  }

  getTasks() {
    return this.tasks;
  }
}
