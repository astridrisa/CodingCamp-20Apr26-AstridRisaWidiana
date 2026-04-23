# Requirements Document

## Introduction

A To-Do List Life Dashboard is a client-side web application built with HTML, CSS, and vanilla JavaScript. It provides users with a personal productivity hub where they can manage tasks organized by life categories (e.g., Work, Personal, Health, Finance), track progress, and get a high-level view of their day and life goals — all stored locally in the browser via the Local Storage API. No backend or server is required.

## Glossary

- **Dashboard**: The main single-page view presenting all life category panels and summary widgets.
- **Task**: A single actionable item with a title, optional due date, priority level, and completion status.
- **Category**: A named grouping of tasks representing a life area (e.g., Work, Personal, Health, Finance).
- **Local_Storage**: The browser's built-in `localStorage` API used to persist all application data client-side.
- **Task_Manager**: The application module responsible for creating, reading, updating, and deleting tasks.
- **Category_Manager**: The application module responsible for creating, renaming, and deleting categories.
- **Dashboard_View**: The UI module responsible for rendering the dashboard, category panels, and summary widgets.
- **Filter**: A user-selected criterion (e.g., priority, due date, completion status) used to narrow the displayed task list.

---

## Requirements

### Requirement 1: Task Creation

**User Story:** As a user, I want to create tasks with relevant details, so that I can track what I need to do.

#### Acceptance Criteria

1. WHEN a user submits a new task form, THE Task_Manager SHALL create a task with a unique ID, title, category, priority (Low / Medium / High), optional due date, and a default completion status of incomplete.
2. IF the task title field is empty when the form is submitted, THEN THE Task_Manager SHALL display an inline validation error and prevent task creation.
3. WHEN a task is created, THE Local_Storage SHALL persist the updated task list immediately.
4. WHEN a task is created, THE Dashboard_View SHALL render the new task in the appropriate category panel without requiring a page reload.

---

### Requirement 2: Task Completion and Status Management

**User Story:** As a user, I want to mark tasks as complete or incomplete, so that I can track my progress.

#### Acceptance Criteria

1. WHEN a user toggles the completion checkbox on a task, THE Task_Manager SHALL update the task's completion status.
2. WHEN a task's completion status changes, THE Local_Storage SHALL persist the updated status immediately.
3. WHEN a task is marked complete, THE Dashboard_View SHALL apply a visual distinction (e.g., strikethrough, muted color) to differentiate it from incomplete tasks.
4. WHEN a task is marked complete, THE Dashboard_View SHALL update the progress indicator for the task's category without requiring a page reload.

---

### Requirement 3: Task Editing and Deletion

**User Story:** As a user, I want to edit and delete tasks, so that I can keep my task list accurate and up to date.

#### Acceptance Criteria

1. WHEN a user activates the edit action on a task, THE Task_Manager SHALL populate an edit form with the task's current title, category, priority, and due date.
2. WHEN a user submits the edit form, THE Task_Manager SHALL update the task's fields and persist the changes to Local_Storage.
3. IF the edited task title is empty when the edit form is submitted, THEN THE Task_Manager SHALL display an inline validation error and prevent the update.
4. WHEN a user activates the delete action on a task, THE Dashboard_View SHALL display a confirmation prompt before deletion.
5. WHEN a user confirms deletion, THE Task_Manager SHALL remove the task and persist the updated list to Local_Storage.
6. WHEN a task is deleted, THE Dashboard_View SHALL remove the task from the category panel and update the progress indicator without requiring a page reload.

---

### Requirement 4: Category Management

**User Story:** As a user, I want to organize tasks into life categories, so that I can see all areas of my life at a glance.

#### Acceptance Criteria

1. THE Dashboard_View SHALL display a default set of categories: Work, Personal, Health, and Finance, on first launch when no data exists in Local_Storage.
2. WHEN a user creates a new category with a unique name, THE Category_Manager SHALL add it and persist it to Local_Storage.
3. IF a user attempts to create a category with a name that already exists (case-insensitive), THEN THE Category_Manager SHALL display an error and prevent creation.
4. WHEN a user renames a category, THE Category_Manager SHALL update the category name and update all tasks belonging to that category, then persist the changes to Local_Storage.
5. WHEN a user deletes a category, THE Dashboard_View SHALL display a confirmation prompt indicating that all tasks within the category will also be deleted.
6. WHEN a user confirms category deletion, THE Category_Manager SHALL remove the category and all its tasks, then persist the changes to Local_Storage.

---

### Requirement 5: Dashboard Summary and Progress Tracking

**User Story:** As a user, I want to see a summary of my tasks and progress, so that I can quickly understand my overall productivity.

#### Acceptance Criteria

1. THE Dashboard_View SHALL display a summary widget showing the total number of tasks, the number of completed tasks, and the number of incomplete tasks across all categories.
2. THE Dashboard_View SHALL display a per-category progress indicator showing the ratio of completed tasks to total tasks for each category.
3. WHEN all tasks in a category are marked complete, THE Dashboard_View SHALL visually highlight the category panel to indicate full completion.
4. WHEN the task list changes (create, update, delete, or toggle), THE Dashboard_View SHALL recalculate and re-render all summary and progress indicators without requiring a page reload.

---

### Requirement 6: Task Filtering and Sorting

**User Story:** As a user, I want to filter and sort tasks, so that I can focus on what matters most.

#### Acceptance Criteria

1. WHEN a user applies a Filter by priority (Low, Medium, or High), THE Dashboard_View SHALL display only tasks matching the selected priority within each category panel.
2. WHEN a user applies a Filter by completion status (Complete or Incomplete), THE Dashboard_View SHALL display only tasks matching the selected status within each category panel.
3. WHEN a user selects a sort order (by due date ascending or by priority descending), THE Dashboard_View SHALL re-render the task list in the selected order within each category panel.
4. WHEN a user clears all active filters and sort options, THE Dashboard_View SHALL restore the full unfiltered task list in the default order.

---

### Requirement 7: Data Persistence and Initialization

**User Story:** As a user, I want my data to be saved automatically, so that I never lose my tasks when I close or refresh the browser.

#### Acceptance Criteria

1. WHEN the application loads, THE Task_Manager SHALL read all tasks and categories from Local_Storage and restore the previous session state.
2. WHEN Local_Storage contains no existing data, THE Dashboard_View SHALL initialize the application with the default categories and an empty task list.
3. WHEN any data mutation occurs (task or category create, update, or delete), THE Local_Storage SHALL be updated synchronously before the UI re-renders.
4. IF Local_Storage data is corrupted or unparseable, THEN THE Task_Manager SHALL discard the corrupted data, initialize with defaults, and display a non-blocking warning message to the user.

---

### Requirement 8: Responsive Layout and Visual Design

**User Story:** As a user, I want the dashboard to be visually clear and usable on different screen sizes, so that I can use it on desktop and mobile.

#### Acceptance Criteria

1. THE Dashboard_View SHALL render a responsive grid layout that displays category panels in multiple columns on screens wider than 768px and in a single column on screens 768px wide or narrower.
2. THE Dashboard_View SHALL apply a clear visual hierarchy using font size, weight, and spacing to distinguish category headings, task titles, and metadata (priority, due date).
3. WHEN a user interacts with a button or interactive element, THE Dashboard_View SHALL provide immediate visual feedback (e.g., hover state, active state) within 100ms.
4. THE Dashboard_View SHALL load and render the initial view within 2 seconds on a standard broadband connection.
