export default class TaskView {
    app = document.getElementById("app");
    taskList = document.getElementById("task-list");
    input = document.getElementById("task-input");
    addButton = document.getElementById("add-btn");
    render(tasks) {
        this.taskList.innerHTML = tasks
            .map((task) => `<li>${task.title}</li>`)
            .join("");
    }
    bindAddTask(handler) {
        this.addButton?.addEventListener("click", () => {
            if (this.input.value) {
                handler(this.input.value);
                this.input.value = "";
            }
        });
    }
}
//# sourceMappingURL=taskView.js.map