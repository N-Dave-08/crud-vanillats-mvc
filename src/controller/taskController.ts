import TaskModel from "../model/taskModel.js";
import TaskView from "../view/taskView.js";

export default class TaskController {
  constructor(
    private model: TaskModel,
    private view: TaskView,
  ) {
    this.onTaskListChanged();
    this.view.bindAddTask(this.handleAddTask.bind(this));
    this.view.bindToggleTask(this.handleToggleTask.bind(this));
    this.view.bindUpdateTaskTitle(this.handleUpdateTaskTitle.bind(this));
    this.view.bindDeleteTask(this.handleDeleteTask.bind(this));
    this.view.bindSortTasks(this.handleSortTasks.bind(this));
  }

  onTaskListChanged() {
    this.view.renderTasks(this.model.getTasks());
  }

  handleAddTask(title: string) {
    this.model.addTask(title);
    this.onTaskListChanged();
  }

  handleToggleTask(id: string) {
    this.model.toggleTask(id);
    this.onTaskListChanged();
  }

  handleUpdateTaskTitle(id: string, newTitle: string) {
    this.model.updateTaskTitle(id, newTitle);
    this.onTaskListChanged();
  }

  handleDeleteTask(id: string) {
    this.model.deleteTask(id);
    this.onTaskListChanged();
  }

  handleSortTasks(criteria: "title" | "completed") {
    this.model.sortTasks(criteria);
    this.onTaskListChanged();
  }
}
