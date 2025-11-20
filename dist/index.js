"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const taskManager_1 = require("./taskManager");
const args = process.argv.slice(2); // Skipping first two args (node and script path)
const command = args[0]; // First argument is the command
// Function to display tasks in a user-friendly format
function displayTasks() {
    const tasks = (0, taskManager_1.listTasks)();
    if (tasks.length === 0) {
        console.log("No tasks found.");
        return;
    }
    console.log("\nTasks:\n");
    tasks.forEach((task) => {
        const status = task.completed ? "✅" : "⬜";
        console.log(`${status} [${task.id}] ${task.title}`);
    });
    console.log("");
}
;
// Main function to handle commands
function main() {
    if (!command) {
        console.log("Please provide a command: add, list, complete, delete");
        console.log('Usage:');
        console.log('  npm run dev add <title>       - Add a new task');
        console.log('  npm run dev list              - List all tasks');
        console.log('  npm run dev complete <id>     - Mark task as completed');
        console.log('  npm run dev delete <id>       - Delete a task');
        return;
    }
    switch (command) {
        case "add": {
            const title = args.slice(1).join(" "); // Join remaining args as title
            if (!title) {
                console.log("Please provide a title for the task.");
                return;
            }
            const newTask = (0, taskManager_1.addTask)(title);
            console.log(`Added task [${newTask.id}]: ${newTask.title}`);
            break;
        }
        case "list": {
            displayTasks();
            break;
        }
        case "complete": {
            const id = parseInt(args[1]); // Parse task ID
            if (isNaN(id)) {
                console.log("Please provide a valid task ID to complete.");
                return;
            }
            if ((0, taskManager_1.completeTask)(id)) {
                console.log(`Marked task [${id}] as completed.`);
            }
            else {
                console.log(`Task with ID [${id}] not found.`);
            }
            break;
        }
        case "delete": {
            const id = parseInt(args[1]); // Parse task ID
            if (isNaN(id)) {
                console.log("Please provide a valid task ID to delete.");
                return;
            }
            if ((0, taskManager_1.deleteTask)(id)) {
                console.log(`Deleted task [${id}].`);
            }
            else {
                console.log(`Task with ID [${id}] not found.`);
            }
            break;
        }
        default:
            console.log(`Unknown command: ${command}`);
            console.log("Run without arguments to see available commands.");
    }
}
;
main(); // Execute main function
