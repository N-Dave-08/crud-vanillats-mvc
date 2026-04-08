import TaskModel from "../model/taskModel.js";
import TaskView from "../view/taskView.js";

export default class TaskController {
  constructor(
    private model: TaskModel,
    private view: TaskView,
  ) {
    this.onTaskListChanged();

    this.view.bindAddTask(this.handleAddTask.bind(this));
  }

  onTaskListChanged() {
    this.view.render(this.model.getTasks());
  }

  handleAddTask(title: string) {
    this.model.addTask(title);
    this.onTaskListChanged();
  }
}
