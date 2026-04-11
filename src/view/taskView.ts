import { Task } from "../model/taskModel.js";

export default class TaskView {
  private taskList = document.getElementById("task-list")!;
  private inputTask = document.getElementById("task-input") as HTMLInputElement;
  private addButton = document.getElementById("add-btn")!;

  renderTasks(tasks: Task[]) {
    this.taskList.innerHTML = tasks
      .map(
        (task) =>
          `<li id='${task.id}'>
              ${task.title}
              <input type='checkbox' class='toggle-check' ${task.isCompleted ? "checked" : ""}>
              <button type='button' class='delete-btn' data-id='${task.id}'>x</button>
            </li>`,
      )
      .join("");
  }

  bindAddTask(handler: Function) {
    this.addButton.addEventListener("click", () => {
      if (this.inputTask.value) {
        handler(this.inputTask.value);
        this.inputTask.value = "";
      }
    });
  }

  bindToggleTask(handler: Function) {
    this.taskList.addEventListener("change", (e) => {
      const target = e.target as HTMLElement;
      if (target.classList.contains("toggle-check")) {
        const id = target.parentElement!.id;
        handler(id);
      }
    });
  }

  bindDeleteTask(handler: Function) {
    this.taskList.addEventListener("click", (e) => {
      const target = e.target as HTMLElement;
      if (target.classList.contains("delete-btn")) {
        const id = target.getAttribute("data-id")!;
        handler(id);
      }
    });
  }
}
