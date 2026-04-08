export interface Task {
    id: string;
    title: string;
    completed: boolean;
}
export default class TaskModel {
    private tasks;
    constructor();
    private save;
    addTask(title: string): Task;
    getTasks(): Task[];
}
//# sourceMappingURL=taskModel.d.ts.map