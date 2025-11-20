import { Task } from "./types";
import { readTasks, writeTasks } from "./storage";

//Generate a unique ID for a new task
function generateId(tasks: Task[]): number {
    const ids = tasks.map((task) => task.id); // Extract existing IDs
    return ids.length > 0 ? Math.max(...ids) + 1 : 1; // Take the max between existing IDs and add 1, or return 1 if no tasks exist
}
//Adding task 
export function addTask(title: string): Task {
    const tasks = readTasks(); // Read existing tasks
    const newTask: Task = {
        id: generateId(tasks), // Generate unique ID
        title: title,
        completed: false,
    };
    tasks.push(newTask);    // Add new task to the list
    writeTasks(tasks);      // Write updated tasks back to storage
    return newTask;
};
//Retrieving task list
export function listTasks(): Task[] {
    return readTasks(); // Return all tasks
}
//Completing task
export function completeTask(id: number): boolean {
    const tasks = readTasks();
    const task = tasks.find((t) => t.id === id); // Find task by ID
    if (task) {
        task.completed = true; // Mark task as completed
        writeTasks(tasks);     // Write updated tasks back to storage
        return true;
    }
    return false; // Return false if task not found
};
//Deleting task
export function deleteTask(id: number): boolean {
    const tasks = readTasks();
    const initialLength = tasks.length; // Initial length of tasks
    const filteredTasks = tasks.filter((t) => t.id !== id); // Remove task by ID
    if (filteredTasks.length === initialLength) {
        return false; // Return false if task not found
    }
    writeTasks(filteredTasks); // Write updated tasks back to storage
    return true;
};
