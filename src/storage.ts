import fs from "fs";
import path from "path";
import { Task } from "./types";

const TASKS_FILE = path.join(process.cwd(), "tasks.json"); // Use current working directory and create path to tasks.json

export const readTasks = (): Task[] => {
  try {
    if (!fs.existsSync(TASKS_FILE)) {
      // If file doesn't exist, return empty array
      return [];
    }
    const data = fs.readFileSync(TASKS_FILE, "utf-8"); // Read file content
    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading tasks:", error);
    return []; // Return empty array on error
  }
};

export const writeTasks = (tasks: Task[]): void => {
  try {
    fs.writeFileSync(TASKS_FILE, JSON.stringify(tasks, null, 2), "utf-8"); // Write tasks to file
  } catch (error) {
    console.error("Error writing tasks:", error);
  }
};
