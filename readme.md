# TypeScript Todo List Application

## Project Overview

This project is a basic Todo List application built with TypeScript using object-oriented programming principles.

The application allows users to:

- Create new todo items
- Mark tasks as completed
- Delete existing todos
- Edit task descriptions
- Filter todos by completion status
- Remove all completed tasks
- Assign a due date to each todo item

This project demonstrates how to use TypeScript interfaces, classes, access modifiers, and error handling to build a clean and type-safe application.

---

## Assignment Requirements

The project satisfies the following requirements:

1. Define a `TodoItem` interface containing the following properties:
   - `id`
   - `task`
   - `completed`
   - `dueDate`

2. Implement a `TodoList` class with methods to:
   - Add a new todo
   - Mark a todo as completed
   - Remove a todo
   - List all todos
   - Filter todos by completion status
   - Update a todo's task description
   - Clear all completed todos

3. Store todo items in a private array inside the `TodoList` class.

4. Use TypeScript features such as:
   - Interfaces
   - Strong typing
   - Access modifiers
   - Encapsulation

---

## TypeScript Concepts Demonstrated

This project showcases the following TypeScript and object-oriented programming concepts:

- Interface design
- Class-based architecture
- Encapsulation using private properties
- State management
- Type safety
- Error handling with descriptive messages
- Clean and maintainable code structure

---

## Features

### Add Todo

Creates a new todo item with a unique ID and a due date.

### Complete Todo

Marks a selected todo item as completed.

### Remove Todo

Deletes a todo item from the list using its ID.

### List Todos

Returns all todo items currently stored in the application.

### Filter Todos

Displays todo items based on whether they are completed or pending.

### Update Todo

Modifies the task description of an existing todo item.

### Clear Completed Todos

Removes all todo items that have been marked as completed.

---

## Error Handling

The application includes validation and error handling to ensure reliable behavior:

- Prevents adding empty task descriptions
- Prevents updating a task with an empty description
- Throws an error when attempting to update, complete, or remove a todo item that does not exist

These checks help maintain data integrity and improve the overall robustness of the application.