export default class TaskController {
    model;
    view;
    constructor(model, view) {
        this.model = model;
        this.view = view;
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
    handleAddTask(title) {
        this.model.addTask(title);
        this.onTaskListChanged();
    }
    handleToggleTask(id) {
        this.model.toggleTask(id);
        this.onTaskListChanged();
    }
    handleUpdateTaskTitle(id, newTitle) {
        this.model.updateTaskTitle(id, newTitle);
        this.onTaskListChanged();
    }
    handleDeleteTask(id) {
        this.model.deleteTask(id);
        this.onTaskListChanged();
    }
    handleSortTasks(criteria) {
        this.model.sortTasks(criteria);
        this.onTaskListChanged();
    }
}
//# sourceMappingURL=taskController.js.map