import type { Task } from "../model/taskModel.js";
export default class TaskView {
    private app;
    private taskList;
    private input;
    private addButton;
    render(tasks: Task[]): void;
    bindAddTask(handler: Function): void;
}
//# sourceMappingURL=taskView.d.ts.map