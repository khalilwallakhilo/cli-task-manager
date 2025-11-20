"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.addTask = addTask;
exports.listTasks = listTasks;
exports.completeTask = completeTask;
exports.deleteTask = deleteTask;
const storage_1 = require("./storage");
//Generate a unique ID for a new task
function generateId(tasks) {
    const ids = tasks.map((task) => task.id); // Extract existing IDs
    return ids.length > 0 ? Math.max(...ids) + 1 : 1; // Take the max between existing IDs and add 1, or return 1 if no tasks exist
}
//Adding task 
function addTask(title) {
    const tasks = (0, storage_1.readTasks)(); // Read existing tasks
    const newTask = {
        id: generateId(tasks), // Generate unique ID
        title: title,
        completed: false,
    };
    tasks.push(newTask); // Add new task to the list
    (0, storage_1.writeTasks)(tasks); // Write updated tasks back to storage
    return newTask;
}
;
//Retrieving task list
function listTasks() {
    return (0, storage_1.readTasks)(); // Return all tasks
}
//Completing task
function completeTask(id) {
    const tasks = (0, storage_1.readTasks)();
    const task = tasks.find((t) => t.id === id); // Find task by ID
    if (task) {
        task.completed = true; // Mark task as completed
        (0, storage_1.writeTasks)(tasks); // Write updated tasks back to storage
        return true;
    }
    return false; // Return false if task not found
}
;
//Deleting task
function deleteTask(id) {
    const tasks = (0, storage_1.readTasks)();
    const initialLength = tasks.length; // Initial length of tasks
    const filteredTasks = tasks.filter((t) => t.id !== id); // Remove task by ID
    if (filteredTasks.length === initialLength) {
        return false; // Return false if task not found
    }
    (0, storage_1.writeTasks)(filteredTasks); // Write updated tasks back to storage
    return true;
}
;
