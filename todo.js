// todo.js
const todos = [];

function addTodo(title, priority) {
  const todo = {
    id: todos.length + 1,
    title: title,
    priority: priority || "medium",
    completed: false,
  };
  todos.push(todo);
  return todo;
}

function completeTodo(id) {
  const todo = todos.find((t) => t.id === id);
  if (todo) {
    todo.completed = true;
  }
}

function listTodos(filterPriority) {
  if (filterPriority) {
    return todos.filter((t) => t.priority === filterPriority);
  }
  return todos;
}