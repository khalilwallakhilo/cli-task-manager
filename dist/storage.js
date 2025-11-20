"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.writeTasks = exports.readTasks = void 0;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const TASKS_FILE = path_1.default.join(process.cwd(), "tasks.json"); // Use current working directory and create path to tasks.json
const readTasks = () => {
    try {
        if (!fs_1.default.existsSync(TASKS_FILE)) {
            // If file doesn't exist, return empty array
            return [];
        }
        const data = fs_1.default.readFileSync(TASKS_FILE, "utf-8"); // Read file content
        return JSON.parse(data);
    }
    catch (error) {
        console.error("Error reading tasks:", error);
        return []; // Return empty array on error
    }
};
exports.readTasks = readTasks;
const writeTasks = (tasks) => {
    try {
        fs_1.default.writeFileSync(TASKS_FILE, JSON.stringify(tasks, null, 2), "utf-8"); // Write tasks to file
    }
    catch (error) {
        console.error("Error writing tasks:", error);
    }
};
exports.writeTasks = writeTasks;
