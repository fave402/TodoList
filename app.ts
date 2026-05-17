export {};

interface TodoItem {
  id: number;
  task: string;
  completed: boolean;
  dueDate: Date;
}

// TodoList class to manage the list of todo items
class TodoList {
  private items: TodoItem[] = [];
  private nextId: number = 1;

  // Method to add a new todo item
  public addTodo(task: string, dueDate: Date): void {
    task = task.trim();
    if (!task.trim()) {
      throw new Error("Task cannot be empty");
    }
    const newTodo: TodoItem = {
      id: this.nextId++,
      task,
      completed: false,
      dueDate,
    };
    this.items.push(newTodo);
  }

  // completed Todo
  public completeTodo(id: number): void {
    const todo = this.findTodoById(id);
    todo.completed = true;
  }

  // Method to RemoveTodo
  public removeTodo(id: number): void {
    const index = this.items.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new Error(`Todo with id ${id} not found`);
    }
    this.items.splice(index, 1);
  }

  // Method to List all todo items
  public listTodos(): TodoItem[] {
    return [...this.items];
  }

  // filter by completion status
  public filterByCompleted(completed: boolean): TodoItem[] {
    return this.items.filter((item) => item.completed === completed);
  }

  // update task description
  public updateTask(id: number, newTask: string): void {
    if (!newTask.trim()) {
      throw new Error("Task cannot be empty");
    }
    const todo = this.findTodoById(id);
    todo.task = newTask;
  }

  // clear all completed tasks
  public clearCompleted(): void {
    this.items = this.items.filter((item) => !item.completed);
  }

  // private method to find a todo item by id
  private findTodoById(id: number): TodoItem {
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