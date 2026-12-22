import { Task, Priority, TaskStatus } from "./types.js";
import { saveTasks } from "./storage.js";

export const tasks: Task[] = [];


export function addTask(
    title: string,
    priority: Priority,
    estimatedMinutes: number,
    description?: string
): Task | undefined {
    const validationError = validateTask(
        title,
        estimatedMinutes,
        description
    );

    if (validationError !== null) {
        console.log(validationError);
        return undefined;
    }

    const task: Task = {
        id: crypto.randomUUID(),
        title: title.trim(),
        description: description?.trim() || undefined,
        priority,
        status: "todo",
        estimatedMinutes,
        spentMinutes: 0,
        createdAt: new Date().toISOString()
    };

    tasks.push(task);

    saveTasks();

    console.log(`Task added: ${task.title}`);

    return task;
}


export function getTasks(): Task[] {
    return tasks;
}


export function getTaskById(id: string): Task | undefined {
    return tasks.find((task) => task.id === id);
}


export function updateTask(
    id: string,
    title: string,
    priority: Priority,
    estimatedMinutes: number,
    description?: string
): void {
    const task = getTaskById(id);

    if (!task) {
        console.log("Task not found!");
        return;
    }

    const validationError = validateTask(
        title,
        estimatedMinutes,
        description
    );

    if (validationError !== null) {
        console.log(validationError);
        return;
    }

    task.title = title.trim();
    task.description = description?.trim() || undefined;
    task.priority = priority;
    task.estimatedMinutes = estimatedMinutes;

    saveTasks();

    console.log(`Task updated: ${task.title}`);
}


export function updateTaskStatus(
    id: string,
    status: TaskStatus
): void {
    const task = getTaskById(id);

    if (!task) {
        console.log("Task not found!");
        return;
    }

    task.status = status;

    saveTasks();

    console.log(
        `Task status updated: ${task.title} (${status})`
    );
}


export function addSpentTime(
    id: string,
    minutes: number
): void {
    const task = getTaskById(id);

    if (!task) {
        console.log("Task not found!");
        return;
    }

    if (
        !Number.isFinite(minutes) ||
        minutes <= 0
    ) {
        console.log("Spent time must be greater than zero!");
        return;
    }

    task.spentMinutes += minutes;

    saveTasks();

    console.log(
        `Added ${minutes} minutes to: ${task.title}`
    );
}



export function removeTask(id: string): void {
    const index = tasks.findIndex(
        (task) => task.id === id
    );

    if (index === -1) {
        console.log("Task not found!");
        return;
    }

    const removedTask = tasks[index];

    tasks.splice(index, 1);

    saveTasks();

    console.log(`Task removed: ${removedTask.title}`);
}


export function searchTasks(query: string): Task[] {
    const searchQuery = query.trim().toLowerCase();

    return tasks.filter((task) =>
        task.title.toLowerCase().includes(searchQuery)
    );
}


export function getTasksByStatus(
    status: TaskStatus
): Task[] {
    return tasks.filter(
        (task) => task.status === status
    );
}


export function getCompletedTasks(): Task[] {
    return getTasksByStatus("completed");
}


export function getPendingTasks(): Task[] {
    return tasks.filter(
        (task) => task.status !== "completed"
    );
}


export function getSortedTasks(
    taskList: Task[] = tasks
): Task[] {
    return taskList.toSorted((a, b) =>
        a.title.localeCompare(b.title)
    );
}


export function getTasksSortedByPriority(
    taskList: Task[] = tasks
): Task[] {
    const priorityOrder: Priority[] = [
        "high",
        "medium",
        "low"
    ];

    return taskList.toSorted(
        (a, b) =>
            priorityOrder.indexOf(a.priority) -
            priorityOrder.indexOf(b.priority)
    );
}


export function getTaskCount(
    taskList: Task[] = tasks
): number {
    return taskList.length;
}


export function getPriorityLabel(
    priority: Priority
): string {
    switch (priority) {
        case "low":
            return "Low";

        case "medium":
            return "Medium";

        case "high":
            return "High";
    }
}


export function getStatusLabel(
    status: TaskStatus
): string {
    switch (status) {
        case "todo":
            return "To do";

        case "in-progress":
            return "In progress";

        case "completed":
            return "Completed";
    }
}


export function getBackup(): Task[] {
    return structuredClone(tasks);
}


export function validateTask(
    title: string,
    estimatedMinutes: number,
    description?: string
): string | null {
    if (title.trim() === "") {
        return "Task title cannot be empty!";
    }

    if (title.trim().length > 80) {
        return "Task title cannot exceed 80 characters!";
    }

    if (description && description.trim().length > 300) {
        return "Description cannot exceed 300 characters!";
    }

    if (
        !Number.isFinite(estimatedMinutes) ||
        estimatedMinutes <= 0 ||
        !Number.isInteger(estimatedMinutes)
    ) {
        return "Estimated time must be a positive whole number!";
    }

    return null;
}


export function initializeTasks(initialTasks: Task[]): void {
  tasks.length = 0;
  tasks.push(...initialTasks);
}