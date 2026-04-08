export default class TaskController {
    model;
    view;
    constructor(model, view) {
        this.model = model;
        this.view = view;
        this.onTaskListChanged();
        this.view.bindAddTask(this.handleAddTask.bind(this));
    }
    onTaskListChanged() {
        this.view.render(this.model.getTasks());
    }
    handleAddTask(title) {
        this.model.addTask(title);
        this.onTaskListChanged();
    }
}
//# sourceMappingURL=taskController.js.map