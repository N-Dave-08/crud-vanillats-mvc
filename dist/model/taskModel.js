export default class TaskModel {
    tasks = [];
    constructor() {
        const saved = localStorage.getItem("tasks");
        if (saved) {
            this.tasks = JSON.parse(saved);
        }
    }
    save() {
        localStorage.setItem("tasks", JSON.stringify(this.tasks));
    }
    addTask(title) {
        const newTask = {
            id: crypto.randomUUID(),
            title,
            isCompleted: false,
        };
        this.tasks.push(newTask);
        this.save();
        return newTask;
    }
    getTasks() {
        return this.tasks;
    }
    toggleTask(id) {
        this.tasks = this.tasks.map((task) => id === task.id ? { ...task, isCompleted: !task.isCompleted } : task);
        this.save();
    }
    updateTaskTitle(id, newTitle) {
        this.tasks = this.tasks.map((task) => task.id === id ? { ...task, title: newTitle } : task);
        this.save();
    }
    deleteTask(id) {
        this.tasks = this.tasks.filter((task) => id !== task.id);
        this.save();
    }
    sortTasks(criteria) {
        if (criteria === "title") {
            this.tasks.sort((a, b) => a.title.localeCompare(b.title));
        }
        else if (criteria === "completed") {
            this.tasks.sort((a, b) => {
                const statusDiff = Number(a.isCompleted) - Number(b.isCompleted);
                if (statusDiff == 0) {
                    return a.title.localeCompare(b.title);
                }
                return statusDiff;
            });
        }
        this.save();
    }
}
console.log("thisB".localeCompare("thisA"));
//# sourceMappingURL=taskModel.js.map