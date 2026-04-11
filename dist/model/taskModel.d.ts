export interface Task {
    id: string;
    title: string;
    isCompleted: boolean;
}
export default class TaskModel {
    private tasks;
    constructor();
    private save;
    addTask(title: string): {
        id: `${string}-${string}-${string}-${string}-${string}`;
        title: string;
        isCompleted: boolean;
    };
    toggleTask(id: string): void;
    deleteTask(id: string): void;
    getTasks(): Task[];
}
//# sourceMappingURL=taskModel.d.ts.map