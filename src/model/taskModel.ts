// The Blueprint for a Task object. Using an interface ensures
// all parts of the app agree on what a "Task" looks like.
export interface Task {
  id: string;
  title: string;
  completed: boolean;
}

export default class TaskModel {
  // 'private' means this array cannot be modified from outside this class.
  // This prevents the View or Controller from accidentally breaking our data.
  private tasks: Task[];

  constructor() {
    // We attempt to pull saved data.
    // The '|| "[]"' is a fallback in case localStorage is empty.
    this.tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
  }

  // Internal helper method to sync our array with the browser's storage.
  private save() {
    localStorage.setItem("tasks", JSON.stringify(this.tasks));
  }

  addTask(title: string) {
    // crypto.randomUUID() generates a unique string (e.g., "550e8400-e29b...")
    const newTask: Task = { id: crypto.randomUUID(), title, completed: false };

    this.tasks.push(newTask);
    this.save(); // Save to localStorage immediately after adding.
    return newTask;
  }

  // A 'getter' method so the Controller can read the tasks
  // without having direct access to the private array.
  getTasks() {
    return this.tasks;
  }
}
