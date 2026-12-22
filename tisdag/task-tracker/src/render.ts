import type { Task, TaskStatus } from "./types.js";

import {
    getTasks,
    getTaskCount,
    getTasksByStatus,
    getCompletedTasks,
    getPriorityLabel,
    getStatusLabel,
    searchTasks,
    getSortedTasks,
    getTasksSortedByPriority,
    updateTaskStatus,
    addSpentTime,
    removeTask
} from "./tasks.js";


let editingTaskId: string | null = null;


export function getEditingTaskId(): string | null {
    return editingTaskId;
}

export function showFormError(message: string): void {
    const element = document.querySelector<HTMLElement>("#form-error");

    if (element) {
        element.textContent = message;
    }
}

function showStorageError(message: string): void {
    const element = document.querySelector<HTMLElement>("#storage-error");

    if (element) {
        element.textContent = message;
    }
}

export function showFeedback(message: string, isError = false): void {
    const element = document.querySelector<HTMLElement>("#app-feedback");

    if (element) {
        element.textContent = message;
        element.classList.toggle("feedback-error", isError);
    }
}

export function updateCharacterCounters(): void {
    const title = document.querySelector<HTMLInputElement>("#task-title");
    const description =
        document.querySelector<HTMLTextAreaElement>("#task-description");

    const titleCounter = document.querySelector<HTMLElement>("#title-counter");
    const descriptionCounter =
        document.querySelector<HTMLElement>("#description-counter");

    if (title && titleCounter) {
        titleCounter.textContent = `${title.value.length}/80`;
    }

    if (description && descriptionCounter) {
        descriptionCounter.textContent = `${description.value.length}/300`;
    }
}

export function openTaskForm(task?: Task): void {
    const section = document.querySelector<HTMLElement>("#task-form-section");
    const form = document.querySelector<HTMLFormElement>("#task-form");
    const heading = document.querySelector<HTMLElement>("#form-heading");
    const title = document.querySelector<HTMLInputElement>("#task-title");
    const description =
        document.querySelector<HTMLTextAreaElement>("#task-description");
    const priority = document.querySelector<HTMLSelectElement>("#task-priority");
    const estimated =
        document.querySelector<HTMLInputElement>("#task-estimated-minutes");

    if (!section || !form || !heading || !title ||
        !description || !priority || !estimated) {
        return;
    }

    form.reset();
    showFormError("");
    showFeedback("");

    if (task) {
        editingTaskId = task.id;
        heading.textContent = "Edit task";
        title.value = task.title;
        description.value = task.description ?? "";
        priority.value = task.priority;
        estimated.value = String(task.estimatedMinutes);
    } else {
        editingTaskId = null;
        heading.textContent = "New task";
    }

    updateCharacterCounters();
    section.hidden = false;
    title.focus();
}

export function closeTaskForm(): void {
    const section = document.querySelector<HTMLElement>("#task-form-section");
    const form = document.querySelector<HTMLFormElement>("#task-form");

    editingTaskId = null;
    form?.reset();
    showFormError("");
    updateCharacterCounters();

    if (section) {
        section.hidden = true;
    }
}

// Read and restore the values of the filter controls.
/* export function getPreferences(): UserPreferences {
    const search = document.querySelector<HTMLInputElement>("#task-search");
    const status = document.querySelector<HTMLSelectElement>("#status-filter");
    const priority = document.querySelector<HTMLSelectElement>("#priority-filter");
    const sort = document.querySelector<HTMLSelectElement>("#sort-order");

    return {
        search: search?.value ?? "",
        status: status?.value ?? "all",
        priority: priority?.value ?? "all",
        sort: sort?.value ?? "default"
    };
}
 */
/* export function applyPreferences(preferences: UserPreferences | null): void {
    if (!preferences) {
        return;
    }

    const search = document.querySelector<HTMLInputElement>("#task-search");
    const status = document.querySelector<HTMLSelectElement>("#status-filter");
    const priority = document.querySelector<HTMLSelectElement>("#priority-filter");
    const sort = document.querySelector<HTMLSelectElement>("#sort-order");

    if (search) search.value = preferences.search;
    if (status) status.value = preferences.status;
    if (priority) priority.value = preferences.priority;
    if (sort) sort.value = preferences.sort;
}
 */
export function getVisibleTasks(): Task[] {
    const searchInput =
        document.querySelector<HTMLInputElement>(
            "#task-search"
        );

    const statusFilter =
        document.querySelector<HTMLSelectElement>(
            "#status-filter"
        );

    const priorityFilter =
        document.querySelector<HTMLSelectElement>(
            "#priority-filter"
        );

    const sortOrder =
        document.querySelector<HTMLSelectElement>(
            "#sort-order"
        );

    const query = searchInput?.value ?? "";
    const status = statusFilter?.value ?? "all";
    const priority = priorityFilter?.value ?? "all";
    const sort = sortOrder?.value ?? "default";

    let visibleTasks = searchTasks(query);

    if (status !== "all") {
        visibleTasks = visibleTasks.filter(
            (task) => task.status === status
        );
    }

    if (priority !== "all") {
        visibleTasks = visibleTasks.filter(
            (task) => task.priority === priority
        );
    }

    switch (sort) {
        case "title":
            visibleTasks = getSortedTasks(visibleTasks);
            break;

        case "priority":
            visibleTasks =
                getTasksSortedByPriority(visibleTasks);
            break;
    }

    return visibleTasks;
}


// Dynamic task cards and their event listeners are created together.
function createTaskCard(task: Task): HTMLLIElement {
    const card = document.createElement("li");
    card.className = "task-card";
    card.dataset.taskId = task.id;

    const header = document.createElement("div");
    header.className = "task-header";

    const text = document.createElement("div");

    const title = document.createElement("h3");
    title.textContent = task.title;

    const description = document.createElement("p");
    description.className = "task-description";
    description.textContent = task.description || "No description provided.";

    text.append(title, description);

    const meta = document.createElement("div");
    meta.className = "task-meta";

    const priority = document.createElement("span");
    priority.className = `badge priority-${task.priority}`;
    priority.textContent = getPriorityLabel(task.priority);

    const status = document.createElement("span");
    status.className = `badge status-${task.status}`;
    status.textContent = getStatusLabel(task.status);

    meta.append(priority, status);
    header.append(text, meta);

    const time = document.createElement("div");
    time.className = "task-time";

    const estimated = document.createElement("span");
    estimated.textContent = `Estimated: ${task.estimatedMinutes} min`;

    const spent = document.createElement("span");
    spent.textContent = `Spent: ${task.spentMinutes} min`;

    const remaining = document.createElement("span");
    remaining.textContent =
        `Remaining: ${Math.max(0, task.estimatedMinutes - task.spentMinutes)} min`;

    time.append(estimated, spent, remaining);

    if (task.spentMinutes > task.estimatedMinutes) {
        const exceeded = document.createElement("span");
        exceeded.className = "time-exceeded";
        exceeded.textContent =
            `Exceeded: ${task.spentMinutes - task.estimatedMinutes} min`;

        time.append(exceeded);
    }

    const date = document.createElement("p");
    date.className = "task-date";
    date.textContent =
        `Created: ${new Date(task.createdAt).toLocaleString("sv-SE")}`;

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const statusSelect = document.createElement("select");
    statusSelect.setAttribute("aria-label", `Status for ${task.title}`);

    const statuses: TaskStatus[] = ["todo", "in-progress", "completed"];

    for (const taskStatus of statuses) {
        const option = document.createElement("option");

        option.value = taskStatus;
        option.textContent = getStatusLabel(taskStatus);
        statusSelect.append(option);
    }

    statusSelect.value = task.status;

    statusSelect.addEventListener("change", () => {
        const newStatus = statusSelect.value;

        if (newStatus === "todo" ||
            newStatus === "in-progress" ||
            newStatus === "completed") {
            updateTaskStatus(task.id, newStatus);
            renderApp();
        }
    });

    const timeButton = document.createElement("button");
    timeButton.type = "button";
    timeButton.className = "button";
    timeButton.textContent = "+15 min";
    timeButton.setAttribute("aria-label", `Add 15 minutes to ${task.title}`);

    timeButton.addEventListener("click", () => {
        addSpentTime(task.id, 15);
        renderApp();
    });

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "button";
    editButton.textContent = "Edit";
    editButton.setAttribute("aria-label", `Edit ${task.title}`);

    editButton.addEventListener("click", () => {
        openTaskForm(task);
    });

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "button button-danger";
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("aria-label", `Delete ${task.title}`);

    deleteButton.addEventListener("click", () => {
        if (confirm(`Delete "${task.title}"?`)) {
            removeTask(task.id);

            if (getEditingTaskId() === task.id) {
                closeTaskForm();
            }

            renderApp();
        }
    });

    actions.append(statusSelect, timeButton, editButton, deleteButton);
    card.append(header, time, date, actions);

    return card;
}

export function renderTasks(taskList: Task[] = getTasks()): void {
    const list = document.querySelector<HTMLUListElement>("#task-list");
    const count = document.querySelector<HTMLElement>("#task-count");
    const emptyState = document.querySelector<HTMLElement>("#empty-state");

    if (!list || !count || !emptyState) {
        return;
    }

    list.replaceChildren();

    const taskCount = getTaskCount(taskList);
    count.textContent = `${taskCount} ${taskCount === 1 ? "task" : "tasks"}`;

    emptyState.hidden = taskCount > 0;
    emptyState.textContent = getTaskCount() === 0
        ? "No tasks available."
        : "No tasks match your filters.";

    for (const task of taskList) {
        list.append(createTaskCard(task));
    }
}

export function renderStatistics(): void {
    const total = getTaskCount();
    const todo = getTasksByStatus("todo").length;
    const inProgress = getTasksByStatus("in-progress").length;
    const completed = getCompletedTasks().length;
    const rate = total === 0 ? 0 : Math.round(completed / total * 100);

    const totalElement = document.querySelector<HTMLElement>("#total-tasks");
    const todoElement = document.querySelector<HTMLElement>("#todo-tasks");
    const progressElement =
        document.querySelector<HTMLElement>("#in-progress-tasks");
    const completedElement =
        document.querySelector<HTMLElement>("#completed-tasks");
    const rateElement = document.querySelector<HTMLElement>("#completion-rate");
    const progress =
        document.querySelector<HTMLProgressElement>("#completion-progress");

    if (totalElement) totalElement.textContent = String(total);
    if (todoElement) todoElement.textContent = String(todo);
    if (progressElement) progressElement.textContent = String(inProgress);
    if (completedElement) completedElement.textContent = String(completed);
    if (rateElement) rateElement.textContent = `${rate}%`;

    if (progress) {
        progress.value = rate;
        progress.textContent = `${rate}%`;
    }
}

/* function renderLastSaved(): void {
    const element = document.querySelector<HTMLElement>("#last-saved");

    if (!element) {
        return;
    }

    try {
        const lastSaved = getLastSaved();

        if (lastSaved === null) {
            element.textContent = "Not saved yet";
            return;
        }

        const date = new Date(lastSaved);

        element.textContent = Number.isNaN(date.getTime())
            ? "Last saved: Unknown"
            : `Last saved: ${date.toLocaleString("sv-SE")}`;
    } catch (error) {
        console.error("Could not read timestamp:", error);
        element.textContent = "Last saved: Unavailable";
    }
} */

export function renderApp(): void {
    renderTasks(getVisibleTasks());
    renderStatistics();
    //renderLastSaved();
    //showStorageError(getStorageError());

    const clearButton =
        document.querySelector<HTMLButtonElement>("#clear-tasks-button");

    if (clearButton) {
        clearButton.disabled = getTaskCount() === 0;
    }
}
