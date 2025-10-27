type Priority = "low" | "medium" | "high";


interface Todo {
    id: number;
    title: string;
    priority: Priority;  // Fixed: changed from 'string' to 'Priority'
    completed: boolean;
}

const todos: Todo[] = [];

function addTodo(title: string, priority: Priority = "medium"): Todo {
    const todo: Todo = {
        id: todos.length + 1,
        title: title,
        priority,
        completed: false,
    };
    todos.push(todo);
    return todo;
}

function completeTodo(id: number): void {
    const todo: Todo | undefined = todos.find((t) => t.id === id);
    if (todo) {
        todo.completed = true;
    }
}

function listTodos(filterPriority?: Priority): Todo[] {
    if (filterPriority) {
        return todos.filter((t) => t.priority === filterPriority);
    }
    return todos;
}

console.log(addTodo("Buy groceries"));
console.log(addTodo("Buy groceries", "high"));
console.log(completeTodo(1));
console.log(listTodos());
console.log(listTodos("high"));
console.log('Finished todos:', listTodos().filter((t) => t.completed).length);