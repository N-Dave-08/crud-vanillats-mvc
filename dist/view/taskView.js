export default class TaskView {
    taskList = document.getElementById("task-list");
    inputTask = document.getElementById("task-input");
    addButton = document.getElementById("add-btn");
    renderTasks(tasks) {
        this.taskList.innerHTML = tasks
            .map((task) => `<li id='${task.id}'>
              <span>${task.title}</span>
              <input type='checkbox' data-action='completed' ${task.isCompleted ? "checked" : ""}/>
              <button type='button' data-action='edit'>edit</button>
              <button type='button' data-action='delete'>x</button>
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
            if (target.dataset.action === "completed") {
                const id = target.parentElement.id;
                handler(id);
            }
        });
    }
    bindUpdateTaskTitle(handler) {
        this.taskList.addEventListener("click", (e) => {
            const target = e.target;
            if (target.dataset.action === "edit") {
                const id = target.parentElement.id;
                const currentTitle = target.parentElement.querySelector("span").innerText;
                const newTitle = prompt("Edit task title:", currentTitle);
                if (newTitle && newTitle.trim() !== "") {
                    handler(id, newTitle);
                }
            }
        });
    }
    bindDeleteTask(handler) {
        this.taskList.addEventListener("click", (e) => {
            const target = e.target;
            if (target.dataset.action === "delete") {
                const id = target.parentElement.id;
                handler(id);
            }
        });
    }
    bindSortTasks(handler) {
        document.addEventListener("click", (e) => {
            const target = e.target;
            if (target.dataset.action === "sort") {
                const criteria = target.dataset.type;
                handler(criteria);
            }
        });
    }
}
//# sourceMappingURL=taskView.js.map