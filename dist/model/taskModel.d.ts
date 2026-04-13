export interface Task {
    id: string;
    title: string;
    isCompleted: boolean;
}
export default class TaskModel {
    private tasks;
    constructor();
    private save;
    addTask(title: string): Task;
    getTasks(): Task[];
    toggleTask(id: string): void;
    updateTaskTitle(id: string, newTitle: string): void;
    deleteTask(id: string): void;
    sortTasks(criteria: "title" | "completed"): void;
}
//# sourceMappingURL=taskModel.d.ts.map