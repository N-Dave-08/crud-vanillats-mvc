import TaskModel from "../model/taskModel.js";
import TaskView from "../view/taskView.js";

export default class TaskController {
  constructor(
    // 'private' in the constructor is shorthand: it creates the
    // property and assigns it the value automatically.
    private model: TaskModel,
    private view: TaskView,
  ) {
    // 1. Initial Render: Show existing tasks on page load.
    this.onTaskListChanged();

    // 2. Binding: We give the View our 'handleAddTask' function.
    // .bind(this) is CRITICAL. Without it, 'this' inside handleAddTask
    // would refer to the Button, not this Controller class.
    this.view.bindAddTask(this.handleAddTask.bind(this));
  }

  // Logic to refresh the screen by asking the Model for data
  // and giving it to the View's render method.
  onTaskListChanged() {
    this.view.render(this.model.getTasks());
  }

  handleAddTask(title: string) {
    this.model.addTask(title); // Step 1: Update Data
    this.onTaskListChanged(); // Step 2: Update UI
  }
}
