# CLI Task Manager

A simple command-line task manager built with TypeScript and Node.js. This application allows you to manage your tasks directly from the terminal with persistent storage.

## Features

- Add new tasks
- List all tasks with completion status
- Mark tasks as completed
- Delete tasks
- Persistent storage using JSON file
- TypeScript support for type safety

## Prerequisites

- Node.js (v14 or higher recommended)
- npm or yarn

## Installation

1. Clone or download this repository
2. Navigate to the project directory:
   ```bash
   cd cli-task-manager
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

## Usage

### Development Mode

Run the application in development mode using ts-node:

```bash
npm run dev <command> [arguments]
```

### Production Mode

1. Build the project:
   ```bash
   npm run build
   ```

2. Run the compiled JavaScript:
   ```bash
   npm start <command> [arguments]
   ```

## Commands

### Add a Task
Add a new task to your list:
```bash
npm run dev add <task title>
```

Example:
```bash
npm run dev add Buy groceries
```

### List All Tasks
Display all tasks with their IDs and completion status:
```bash
npm run dev list
```

Output example:
```
Tasks:

⬜ [1] Buy groceries
✅ [2] Complete project
⬜ [3] Call dentist
```

### Complete a Task
Mark a task as completed by its ID:
```bash
npm run dev complete <task id>
```

Example:
```bash
npm run dev complete 1
```

### Delete a Task
Remove a task from your list by its ID:
```bash
npm run dev delete <task id>
```

Example:
```bash
npm run dev delete 1
```

### Help
Run without arguments to see available commands:
```bash
npm run dev
```

## Project Structure

```
cli-task-manager/
├── src/
│   ├── index.ts          # Main entry point and CLI interface
│   ├── taskManager.ts    # Task management logic
│   ├── storage.ts        # File storage operations
│   └── types.ts          # TypeScript type definitions
├── dist/                 # Compiled JavaScript output
├── tasks.json            # Task storage file (created automatically)
├── package.json          # Project configuration
└── tsconfig.json         # TypeScript configuration
```

## Data Storage

Tasks are stored in a `tasks.json` file in the project root directory. This file is created automatically when you add your first task. Each task contains:

- `id`: Unique identifier
- `title`: Task description
- `completed`: Boolean completion status

## TypeScript Configuration

The project uses strict TypeScript settings for better type safety:
- Target: ES2020
- Module: CommonJS
- Strict mode enabled

## License

ISC

## Author

Your name here
