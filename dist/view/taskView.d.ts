import { Task } from "../model/taskModel.js";
export default class TaskView {
    private taskList;
    private inputTask;
    private addButton;
    renderTasks(tasks: Task[]): void;
    bindAddTask(handler: Function): void;
    bindToggleTask(handler: Function): void;
    bindUpdateTaskTitle(handler: Function): void;
    bindDeleteTask(handler: Function): void;
    bindSortTasks(handler: Function): void;
}
//# sourceMappingURL=taskView.d.ts.map