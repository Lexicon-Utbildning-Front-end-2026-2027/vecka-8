// ========================================
// Types
// ========================================

type Priority = "low" | "medium" | "high";

type TaskStatus = "todo" | "in-progress" | "completed";

interface Task {
    id: string;
    title: string;
    description?: string;
    priority: Priority;
    status: TaskStatus;
    estimatedMinutes: number;
    spentMinutes: number;
    createdAt: string;
}


// ========================================
// Data
// ========================================

const tasks: Task[] = [];

let editingTaskId: string | null = null;

const STORAGE_KEY = "task-tracker-tasks";


// ========================================
// Application logic
// ========================================


// Storage


function saveTasks(): void {
    try {
        const json = JSON.stringify(tasks);

        localStorage.setItem(STORAGE_KEY, json);
    } catch (error) {
        console.log("Could not save tasks:", error);
    }
}


function loadTasks(): Task[] {
    try {
        const savedTasks = localStorage.getItem(STORAGE_KEY);

        if (savedTasks === null) {
            return [];
        }

        const parsedTasks: unknown = JSON.parse(savedTasks);

        if (!Array.isArray(parsedTasks)) {
            throw new Error("Stored tasks must be an array");
        }

        return parsedTasks;
        
    } catch (error) {
        console.log("Could not load tasks: ", error);
        return [];
    }
}





function validateTask(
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


function addTask(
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


function getTasks(): Task[] {
    return tasks;
}


function getTaskById(id: string): Task | undefined {
    return tasks.find((task) => task.id === id);
}


function updateTask(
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


function updateTaskStatus(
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


function addSpentTime(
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


function removeTask(id: string): void {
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


function searchTasks(query: string): Task[] {
    const searchQuery = query.trim().toLowerCase();

    return tasks.filter((task) =>
        task.title.toLowerCase().includes(searchQuery)
    );
}


function getTasksByStatus(
    status: TaskStatus
): Task[] {
    return tasks.filter(
        (task) => task.status === status
    );
}


function getCompletedTasks(): Task[] {
    return getTasksByStatus("completed");
}


function getPendingTasks(): Task[] {
    return tasks.filter(
        (task) => task.status !== "completed"
    );
}


function getSortedTasks(
    taskList: Task[] = tasks
): Task[] {
    return taskList.toSorted((a, b) =>
        a.title.localeCompare(b.title)
    );
}


function getTasksSortedByPriority(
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


function getTaskCount(
    taskList: Task[] = tasks
): number {
    return taskList.length;
}


function getPriorityLabel(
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


function getStatusLabel(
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


function getBackup(): Task[] {
    return structuredClone(tasks);
}


function getVisibleTasks(): Task[] {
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


// ========================================
// Rendering
// ========================================

function showFormError(message: string): void {
    const errorElement =
        document.querySelector("#form-error");

    if (errorElement) {
        errorElement.textContent = message;
    }
}


function showFeedback(message: string): void {
    const feedbackElement =
        document.querySelector("#app-feedback");

    if (feedbackElement) {
        feedbackElement.textContent = message;
    }
}


function updateCharacterCounters(): void {
    const titleInput =
        document.querySelector<HTMLInputElement>(
            "#task-title"
        );

    const descriptionInput =
        document.querySelector<HTMLTextAreaElement>(
            "#task-description"
        );

    const titleCounter =
        document.querySelector("#title-counter");

    const descriptionCounter =
        document.querySelector("#description-counter");

    if (titleInput && titleCounter) {
        titleCounter.textContent =
            `${titleInput.value.length} / 80 characters`;
    }

    if (descriptionInput && descriptionCounter) {
        descriptionCounter.textContent =
            `${descriptionInput.value.length} / 300 characters`;
    }
}


function openTaskForm(task?: Task): void {
    const form =
        document.querySelector<HTMLFormElement>(
            "#task-form"
        );

    const formSection =
        document.querySelector<HTMLElement>(
            "#task-form-section"
        );

    const formHeading =
        document.querySelector("#form-heading");

    const titleInput =
        document.querySelector<HTMLInputElement>(
            "#task-title"
        );

    const descriptionInput =
        document.querySelector<HTMLTextAreaElement>(
            "#task-description"
        );

    const priorityInput =
        document.querySelector<HTMLSelectElement>(
            "#task-priority"
        );

    const estimatedMinutesInput =
        document.querySelector<HTMLInputElement>(
            "#task-estimated-minutes"
        );

    if (
        !form ||
        !formSection ||
        !formHeading ||
        !titleInput ||
        !descriptionInput ||
        !priorityInput ||
        !estimatedMinutesInput
    ) {
        return;
    }

    form.reset();

    showFormError("");
    showFeedback("");

    if (task) {
        editingTaskId = task.id;

        formHeading.textContent = "Edit task";

        titleInput.value = task.title;

        descriptionInput.value =
            task.description ?? "";

        priorityInput.value = task.priority;

        estimatedMinutesInput.valueAsNumber =
            task.estimatedMinutes;
    } else {
        editingTaskId = null;

        formHeading.textContent = "New task";
    }

    updateCharacterCounters();

    formSection.hidden = false;

    titleInput.focus();
}


function closeTaskForm(): void {
    editingTaskId = null;

    const form =
        document.querySelector<HTMLFormElement>(
            "#task-form"
        );

    const formSection =
        document.querySelector<HTMLElement>(
            "#task-form-section"
        );

    if (form && formSection) {
        form.reset();

        showFormError("");

        updateCharacterCounters();

        formSection.hidden = true;
    }
}


function createTaskCard(task: Task): HTMLLIElement {
    const taskCard = document.createElement("li");

    taskCard.classList.add("task-card");

    taskCard.dataset.taskId = task.id;


    // Task header

    const header = document.createElement("div");

    header.classList.add("task-header");

    const content = document.createElement("div");

    const title = document.createElement("h3");

    title.textContent = task.title;

    const description = document.createElement("p");

    description.classList.add("task-description");

    description.textContent =
        task.description ?? "No description provided";

    content.append(title, description);

    header.append(content);

    taskCard.append(header);


    // Priority and status

    const meta = document.createElement("div");

    meta.classList.add("task-meta");

    const priority = document.createElement("span");

    priority.classList.add(
        "badge",
        `priority-${task.priority}`
    );

    priority.textContent =
        `${getPriorityLabel(task.priority)} priority`;

    const status = document.createElement("span");

    status.classList.add(
        "badge",
        `status-${task.status}`
    );

    status.textContent =
        getStatusLabel(task.status);

    meta.append(priority, status);

    taskCard.append(meta);


    // Time information

    let remainingMinutes =
        task.estimatedMinutes - task.spentMinutes;

    let exceededMinutes = 0;

    if (remainingMinutes < 0) {
        exceededMinutes = -remainingMinutes;
        remainingMinutes = 0;
    }

    const timeContainer =
        document.createElement("div");

    timeContainer.classList.add("task-time");

    const estimatedTime =
        document.createElement("span");

    estimatedTime.textContent =
        `Estimated: ${task.estimatedMinutes} min`;

    const spentTime =
        document.createElement("span");

    spentTime.textContent =
        `Spent: ${task.spentMinutes} min`;

    const remainingTime =
        document.createElement("span");

    remainingTime.textContent =
        `Remaining: ${remainingMinutes} min`;

    timeContainer.append(
        estimatedTime,
        spentTime,
        remainingTime
    );

    if (exceededMinutes > 0) {
        const exceededTime =
            document.createElement("span");

        exceededTime.classList.add("time-exceeded");

        exceededTime.textContent =
            `Exceeded: ${exceededMinutes} min`;

        timeContainer.append(exceededTime);
    }

    taskCard.append(timeContainer);


    // Created date

    const createdDate = document.createElement("p");

    createdDate.classList.add("task-date");

    const formattedDate =
        new Date(task.createdAt)
            .toLocaleDateString("sv-SE");

    createdDate.textContent =
        `Created: ${formattedDate}`;

    taskCard.append(createdDate);


    // Task actions

    const actions = document.createElement("div");

    actions.classList.add("task-actions");


    // Status select

    const statusSelect =
        document.createElement("select");

    statusSelect.setAttribute(
        "aria-label",
        `Change status for ${task.title}`
    );

    const statuses: TaskStatus[] = [
        "todo",
        "in-progress",
        "completed"
    ];

    statuses.forEach((status) => {
        const option =
            document.createElement("option");

        option.value = status;

        option.textContent =
            getStatusLabel(status);

        statusSelect.append(option);
    });

    statusSelect.value = task.status;

    statusSelect.addEventListener("change", () => {
        const newStatus = statusSelect.value;

        if (
            newStatus === "todo" ||
            newStatus === "in-progress" ||
            newStatus === "completed"
        ) {
            updateTaskStatus(task.id, newStatus);

            renderApp();
        }
    });


    // Add time button

    const addTimeButton =
        document.createElement("button");

    addTimeButton.type = "button";

    addTimeButton.textContent = "+15 min";

    addTimeButton.classList.add("button");

    addTimeButton.setAttribute(
        "aria-label",
        `Add 15 minutes to ${task.title}`
    );

    addTimeButton.addEventListener("click", () => {
        addSpentTime(task.id, 15);

        renderApp();
    });


    // Edit button

    const editButton =
        document.createElement("button");

    editButton.type = "button";

    editButton.textContent = "Edit";

    editButton.classList.add("button");

    editButton.setAttribute(
        "aria-label",
        `Edit ${task.title}`
    );

    editButton.addEventListener("click", () => {
        openTaskForm(task);
    });


    // Delete button

    const deleteButton =
        document.createElement("button");

    deleteButton.type = "button";

    deleteButton.textContent = "Delete";

    deleteButton.classList.add(
        "button",
        "button-danger"
    );

    deleteButton.setAttribute(
        "aria-label",
        `Delete ${task.title}`
    );

    deleteButton.addEventListener("click", () => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${task.title}"?`
        );

        if (!confirmed) {
            return;
        }

        removeTask(task.id);

        renderApp();
    });


    // Append task actions

    actions.append(
        statusSelect,
        addTimeButton,
        editButton,
        deleteButton
    );

    taskCard.append(actions);

    return taskCard;
}


function renderTasks(
    taskList: Task[] = tasks
): void {
    const taskListElement =
        document.querySelector("#task-list");

    const taskCountElement =
        document.querySelector("#task-count");

    const emptyState =
        document.querySelector<HTMLElement>(
            "#empty-state"
        );

    if (
        !taskListElement ||
        !taskCountElement ||
        !emptyState
    ) {
        return;
    }

    taskListElement.replaceChildren();

    const taskCount = getTaskCount(taskList);

    taskCountElement.textContent =
        taskCount === 1
            ? "1 task"
            : `${taskCount} tasks`;

    emptyState.hidden = taskCount !== 0;

    if (taskCount === 0) {
        if (getTaskCount() === 0) {
            emptyState.textContent =
                "No tasks available.";
        } else {
            emptyState.textContent =
                "No tasks match your search or filters.";
        }
    }

    taskList.forEach((task) => {
        const taskCard = createTaskCard(task);

        taskListElement.append(taskCard);
    });
}


function renderStatistics(): void {
    const totalTasks = getTaskCount();

    const todoTasks =
        getTasksByStatus("todo").length;

    const inProgressTasks =
        getTasksByStatus("in-progress").length;

    const completedTasks =
        getCompletedTasks().length;

    const completionRate =
        totalTasks > 0
            ? Math.round(
                (completedTasks / totalTasks) * 100
            )
            : 0;


    // Get DOM elements

    const totalTasksElement =
        document.querySelector("#total-tasks");

    const todoTasksElement =
        document.querySelector("#todo-tasks");

    const inProgressTasksElement =
        document.querySelector("#in-progress-tasks");

    const completedTasksElement =
        document.querySelector("#completed-tasks");

    const completionRateElement =
        document.querySelector("#completion-rate");

    const progress =
        document.querySelector<HTMLProgressElement>(
            "#completion-progress"
        );


    // Update statistics

    if (totalTasksElement) {
        totalTasksElement.textContent =
            String(totalTasks);
    }

    if (todoTasksElement) {
        todoTasksElement.textContent =
            String(todoTasks);
    }

    if (inProgressTasksElement) {
        inProgressTasksElement.textContent =
            String(inProgressTasks);
    }

    if (completedTasksElement) {
        completedTasksElement.textContent =
            String(completedTasks);
    }

    if (completionRateElement) {
        completionRateElement.textContent =
            `${completionRate}%`;
    }

    if (progress) {
        progress.value = completionRate;

        progress.textContent =
            `${completionRate}%`;
    }
}


function renderApp(): void {
    renderTasks(getVisibleTasks());

    renderStatistics();
}


// ========================================
// Event handling
// ========================================

function initializeFormEvents(): void {
    const newTaskButton =
        document.querySelector<HTMLButtonElement>(
            "#new-task-button"
        );

    const cancelTaskButton =
        document.querySelector<HTMLButtonElement>(
            "#cancel-task-button"
        );

    const formSection =
        document.querySelector<HTMLElement>(
            "#task-form-section"
        );

    const form =
        document.querySelector<HTMLFormElement>(
            "#task-form"
        );

    const titleInput =
        document.querySelector<HTMLInputElement>(
            "#task-title"
        );

    const descriptionInput =
        document.querySelector<HTMLTextAreaElement>(
            "#task-description"
        );

    const priorityInput =
        document.querySelector<HTMLSelectElement>(
            "#task-priority"
        );

    const estimatedMinutesInput =
        document.querySelector<HTMLInputElement>(
            "#task-estimated-minutes"
        );


    // New task button

    if (newTaskButton && formSection) {
        newTaskButton.disabled = false;

        newTaskButton.addEventListener("click", () => {
            openTaskForm();
        });
    }


    // Cancel button

    if (cancelTaskButton) {
        cancelTaskButton.addEventListener(
            "click",
            closeTaskForm
        );
    }


    // Character counters

    if (titleInput) {
        titleInput.addEventListener(
            "input",
            updateCharacterCounters
        );
    }

    if (descriptionInput) {
        descriptionInput.addEventListener(
            "input",
            updateCharacterCounters
        );
    }


    // Close form with Escape

    document.addEventListener("keydown", (event) => {
        if (
            event.key === "Escape" &&
            formSection &&
            !formSection.hidden
        ) {
            closeTaskForm();
        }
    });


    // Form submission

    if (
        form &&
        titleInput &&
        descriptionInput &&
        priorityInput &&
        estimatedMinutesInput
    ) {
        form.addEventListener("submit", (event) => {
            event.preventDefault();


            // Clear previous feedback

            showFormError("");
            showFeedback("");


            // Read form values

            const title = titleInput.value.trim();

            const description =
                descriptionInput.value.trim();

            const priority = priorityInput.value;

            const estimatedMinutes =
                estimatedMinutesInput.valueAsNumber;


            // Validate priority

            if (
                priority !== "low" &&
                priority !== "medium" &&
                priority !== "high"
            ) {
                showFormError("Invalid priority!");

                return;
            }


            // Validate task

            const validationError = validateTask(
                title,
                estimatedMinutes,
                description
            );

            if (validationError !== null) {
                showFormError(validationError);

                return;
            }


            // Create or update task

            let feedbackMessage: string;

            if (editingTaskId !== null) {
                const existingTask =
                    getTaskById(editingTaskId);

                if (!existingTask) {
                    showFormError("Task not found!");

                    return;
                }

                updateTask(
                    editingTaskId,
                    title,
                    priority,
                    estimatedMinutes,
                    description
                );

                feedbackMessage =
                    "Task updated successfully!";
            } else {
                const task = addTask(
                    title,
                    priority,
                    estimatedMinutes,
                    description
                );

                if (!task) {
                    showFormError(
                        "Could not create task!"
                    );

                    return;
                }

                feedbackMessage =
                    "Task created successfully!";
            }


            // Update user interface

            renderApp();

            closeTaskForm();

            showFeedback(feedbackMessage);
        });
    }

    updateCharacterCounters();
}


function initializeEvents(): void {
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


    // Search

    if (searchInput) {
        searchInput.disabled = false;

        searchInput.addEventListener(
            "input",
            renderApp
        );
    }


    // Status filter

    if (statusFilter) {
        statusFilter.disabled = false;

        statusFilter.addEventListener(
            "change",
            renderApp
        );
    }


    // Priority filter

    if (priorityFilter) {
        priorityFilter.disabled = false;

        priorityFilter.addEventListener(
            "change",
            renderApp
        );
    }


    // Sorting

    if (sortOrder) {
        sortOrder.disabled = false;

        sortOrder.addEventListener(
            "change",
            renderApp
        );
    }


    // Reset filters

    const toolbar =
        document.querySelector(".toolbar");

    if (toolbar) {
        const resetButton =
            document.createElement("button");

        resetButton.type = "button";

        resetButton.id = "reset-filters";

        resetButton.textContent = "Reset filters";

        resetButton.classList.add("button");

        resetButton.addEventListener("click", () => {
            if (searchInput) {
                searchInput.value = "";
            }

            if (statusFilter) {
                statusFilter.value = "all";
            }

            if (priorityFilter) {
                priorityFilter.value = "all";
            }

            if (sortOrder) {
                sortOrder.value = "default";
            }

            renderApp();
        });

        toolbar.append(resetButton);
    }


    // Form events

    initializeFormEvents();
}


// ========================================
// Application
// ========================================



tasks.push(...loadTasks());


// Initialize application

initializeEvents();

renderApp();



/* function validateAge(age: number): void {
    if (age < 0) {
        throw new Error("Age cannot be negative!");
    }

    console.log("Valid age");
}


try {
    validateAge(-5);
} catch (error) {
    console.error(error);
}
 */




/* const invalidJson = '{"title": "Learn JSON"';
 /* const invalidJson = '{"title":"Learn JSON"}'; */

/* try {
    const data = JSON.parse(invalidJson);

    console.log(data);
} catch (error) {
    console.log("Could not parse JSON", error);
} finally {
    console.log("Finished");
}

console.log("Application continues here..."); 
 */



/*
Egenskap	                localStorage	    sessionStorage
Finns kvar vid omladdning	Ja	                Ja
Finns normalt kvar när fliken stängs	Ja	    Nej
Finns normalt kvar när webbläsaren stängs	Ja	Nej
Lagrar värden som strängar	Ja	                Ja
Kräver en server	        Nej	                Nej



localStorage
Key	        Value
username	Peter
theme	    dark


*/



/* const json = { "title": "Learn JSON" };

const data = JSON.parse(json);

 */
/* 
{
    title: "Learn JSON",
    priority: "high",
    completed: false
} */

/* 
{
    "name": "Robert",
    "age": 28,
    "isActive": true
} */

/*
Datatyp     Exempel
string      "Learn TS"
Number      42
Boolean     true
Null        null
Object      {"name": "Peter"}
Array       ["HTML", "CSS"]

{
    "name": "Peter",
    "age": 52,
    "isActive": true,
    "phone": null,
    "address": {
        "city": "Nora",
        "country": "Sweden"
    },
    "skills": [
        "HTML",
        "CSS",
        "TypeScript"
    ]
}



*/




/*
<form>      HTMLFormElement
<input>     HTMLInputElement
<textarea>  HTMLTextAreaElement
<select>    HTMLSelectElement
<button>    HTMLButtonElement
*/


/*
Event  -> State  -> Render
*/



/* 
const button = document.createElement("button");

button.textContent = "Delete";

button.addEventListener("click", () => {
    console.log("Delete button clicked");
})
 */






/* function handleNewTaskClick(event: Event): void {
    console.log(event.currentTarget);
}

const newTaskButton = document.querySelector<HTMLButtonElement>("#new-task-button");

if (newTaskButton) {
    newTaskButton.disabled = false;

    newTaskButton.addEventListener("click", handleNewTaskClick);
}



const searchInput = document.querySelector<HTMLInputElement>("#task-search");

if (searchInput) {
    searchInput.disabled = false;

    searchInput.addEventListener("change", () => {
        console.log(searchInput.value);
    })
} */



/*
Klickar på en knapp
Click -event
removeTask()
renderTasks()

*/


/*
click
input
change
submit
keydown
focus
blur
*/