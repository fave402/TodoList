// TodoList class to manage the list of todo items
class TodoList {
    items = [];
    nextId = 1;
    // Method to add a new todo item
    addTodo(task, dueDate) {
        task = task.trim();
        if (!task.trim()) {
            throw new Error("Task cannot be empty");
        }
        const newTodo = {
            id: this.nextId++,
            task,
            completed: false,
            dueDate,
        };
        this.items.push(newTodo);
    }
    // completed Todo
    completeTodo(id) {
        const todo = this.findTodoById(id);
        todo.completed = true;
    }
    // Method to RemoveTodo
    removeTodo(id) {
        const index = this.items.findIndex((item) => item.id === id);
        if (index === -1) {
            throw new Error(`Todo with id ${id} not found`);
        }
        this.items.splice(index, 1);
    }
    // Method to List all todo items
    listTodos() {
        return [...this.items];
    }
    // filter by completion status
    filterByCompleted(completed) {
        return this.items.filter((item) => item.completed === completed);
    }
    // update task description
    updateTask(id, newTask) {
        if (!newTask.trim()) {
            throw new Error("Task cannot be empty");
        }
        const todo = this.findTodoById(id);
        todo.task = newTask;
    }
    // clear all completed tasks
    clearCompleted() {
        this.items = this.items.filter((item) => !item.completed);
    }
    // private method to find a todo item by id
    findTodoById(id) {
        const todo = this.items.find((item) => item.id === id);
        if (!todo) {
            throw new Error(`Todo with id ${id} not found`);
        }
        return todo;
    }
}
// Example usage
const todoList = new TodoList();
todoList.addTodo("Make hair for POP", new Date("2024-05-20"));
todoList.addTodo("Start Javascript project", new Date("2024-05-19"));
todoList.addTodo("  Finish Project  ", new Date("2026-05-25"));
// Add a todo with an empty task
// todoList.addTodo(" ", new Date(""));
console.log(todoList.listTodos());
console.log("................................................");
console.log("................................................");
console.log("................................................");
todoList.completeTodo(1);
console.log(todoList.filterByCompleted(true));
console.log("................................................");
console.log("................................................");
console.log("................................................");
todoList.updateTask(2, "Start TypeScript project");
console.log(todoList.listTodos());
console.log("................................................");
console.log("................................................");
console.log("................................................");
todoList.clearCompleted();
console.log(todoList.listTodos());
console.log("................................................");
console.log("................................................");
console.log("................................................");
console.log(todoList.listTodos());
console.log("................................................");
console.log("................................................");
console.log("................................................");
todoList.removeTodo(2);
console.log(todoList.listTodos());
export {};
