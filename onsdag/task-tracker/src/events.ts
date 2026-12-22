import {
    addTask,
    updateTask,
    getTaskById,
    validateTask
} from "./tasks.js";

import {
    renderApp,
    openTaskForm,
    closeTaskForm,
    showFormError,
    getEditingTaskId
} from "./render.js";

const editingTaskId = getEditingTaskId();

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


export function initializeEvents(): void {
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