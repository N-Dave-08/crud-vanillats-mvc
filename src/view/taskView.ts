import type { Task } from "../model/taskModel.js";

export default class TaskView {
  private taskList = document.getElementById("task-list")!;
  private input = document.getElementById("task-input") as HTMLInputElement;
  private addButton = document.getElementById("add-btn");

  render(tasks: Task[]) {
    this.taskList.innerHTML = tasks
      .map((task) => `<li>${task.title}</li>`)
      .join("");
  }

  bindAddTask(handler: Function) {
    this.addButton?.addEventListener("click", () => {
      if (this.input.value) {
        handler(this.input.value);
        this.input.value = "";
      }
    });
  }
}
