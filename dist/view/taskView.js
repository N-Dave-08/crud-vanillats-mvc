export default class TaskView {
    taskList = document.getElementById("task-list");
    inputTask = document.getElementById("task-input");
    addButton = document.getElementById("add-btn");
    renderTasks(tasks) {
        this.taskList.innerHTML = tasks
            .map((task) => `<li id='${task.id}'>
              ${task.title}
              <input type='checkbox' class='toggle-check' ${task.isCompleted ? "checked" : ""}>
              <button type='button' class='delete-btn' data-id='${task.id}'>x</button>
            </li>`)
            .join("");
    }
    bindAddTask(handler) {
        this.addButton.addEventListener("click", () => {
            if (this.inputTask.value) {
                handler(this.inputTask.value);
                this.inputTask.value = "";
            }
        });
    }
    bindToggleTask(handler) {
        this.taskList.addEventListener("change", (e) => {
            const target = e.target;
            if (target.classList.contains("toggle-check")) {
                const id = target.parentElement.id;
                handler(id);
            }
        });
    }
    bindDeleteTask(handler) {
        this.taskList.addEventListener("click", (e) => {
            const target = e.target;
            if (target.classList.contains("delete-btn")) {
                const id = target.getAttribute("data-id");
                handler(id);
            }
        });
    }
}
//# sourceMappingURL=taskView.js.map