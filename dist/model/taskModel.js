export default class TaskModel {
    tasks;
    constructor() {
        this.tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
    }
    save() {
        localStorage.setItem("tasks", JSON.stringify(this.tasks));
    }
    addTask(title) {
        const newTask = { id: crypto.randomUUID(), title, completed: false };
        this.tasks.push(newTask);
        this.save();
        return newTask;
    }
    getTasks() {
        return this.tasks;
    }
}
//# sourceMappingURL=taskModel.js.map