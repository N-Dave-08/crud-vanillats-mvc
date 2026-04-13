import TaskModel from "../model/taskModel.js";
import TaskView from "../view/taskView.js";
export default class TaskController {
    private model;
    private view;
    constructor(model: TaskModel, view: TaskView);
    onTaskListChanged(): void;
    handleAddTask(title: string): void;
    handleToggleTask(id: string): void;
    handleUpdateTaskTitle(id: string, newTitle: string): void;
    handleDeleteTask(id: string): void;
    handleSortTasks(criteria: "title" | "completed"): void;
}
//# sourceMappingURL=taskController.d.ts.map