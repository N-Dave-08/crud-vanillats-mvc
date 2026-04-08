import TaskController from "./controller/taskController.js";
import TaskModel from "./model/taskModel.js";
import TaskView from "./view/taskView.js";

/** * Here we instantiate the classes.
 * We "inject" the Model and View into the Controller.
 * This is called Dependency Injection—it makes the code very easy to test.
 */
new TaskController(new TaskModel(), new TaskView());
