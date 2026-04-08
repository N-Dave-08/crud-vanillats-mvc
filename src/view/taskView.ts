// 'import type' is a TS optimization—it tells the compiler we
// only need the 'Task' definition, not the actual code from the model.
import type { Task } from "../model/taskModel.js";

export default class TaskView {
  // '!' is the "Non-Null Assertion". It tells TS: "I promise this element exists."
  private taskList = document.getElementById("task-list")!;

  // 'as HTMLInputElement' is Type Casting. It gives us access to '.value'.
  private input = document.getElementById("task-input") as HTMLInputElement;

  // No '!' here means this variable could be null, so we use '?' later.
  private addButton = document.getElementById("add-btn");

  render(tasks: Task[]) {
    // We map over the data and turn objects into HTML strings.
    // .join("") turns the array of strings into one long HTML block.
    this.taskList.innerHTML = tasks
      .map((task) => `<li>${task.title}</li>`)
      .join("");
  }

  // This is a "Binding" method. It takes a function (the handler)
  // from the Controller and 'plugs it into' the button click.
  bindAddTask(handler: Function) {
    // The '?' (Optional Chaining) checks if addButton exists before adding the listener.
    this.addButton?.addEventListener("click", () => {
      if (this.input.value) {
        handler(this.input.value); // Passing data up to the Controller
        this.input.value = ""; // Resetting the UI (Clearing input)
      }
    });
  }
}
