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
              <span>${task.title}</span>
              <input type='checkbox' data-action='completed' ${task.isCompleted ? "checked" : ""}/>
              <button type='button' data-action='edit'>edit</button>
              <button type='button' data-action='delete'>x</button>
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
      if (target.dataset.action === "completed") {
        const id = target.parentElement!.id;
        handler(id);
      }
    });
  }

  bindUpdateTaskTitle(handler: Function) {
    this.taskList.addEventListener("click", (e) => {
      const target = e.target as HTMLElement;
      if (target.dataset.action === "edit") {
        const id = target.parentElement!.id;

        const currentTitle =
          target.parentElement!.querySelector("span")!.innerText;
        const newTitle = prompt("Edit task title:", currentTitle);

        if (newTitle && newTitle.trim() !== "") {
          handler(id, newTitle);
        }
      }
    });
  }

  bindDeleteTask(handler: Function) {
    this.taskList.addEventListener("click", (e) => {
      const target = e.target as HTMLElement;
      if (target.dataset.action === "delete") {
        const id = target.parentElement!.id;
        handler(id);
      }
    });
  }

  bindSortTasks(handler: Function) {
    document.addEventListener("click", (e) => {
      const target = e.target as HTMLElement;

      if (target.dataset.action === "sort") {
        const criteria = target.dataset.type;
        handler(criteria);
      }
    });
  }
}
