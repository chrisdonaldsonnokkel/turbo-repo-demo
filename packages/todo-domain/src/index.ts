// Simple domain types and helpers for Todo items

export type TodoId = string;

export interface Todo {
  id: TodoId;
  title: string;
  completed: boolean;
}

// Tiny "business rule": title cannot be empty
export function createTodo(title: string): Todo {
  const trimmed = title.trim();
  if (!trimmed) {
    throw new Error("Todo title cannot be empty");
  }
  return {
    id: generateId(),
    title: trimmed,
    completed: false,
  };
}

// A "migration-ready" place to add new fields later.
// e.g. dueDate?: string
export function toggleTodo(todo: Todo): Todo {
  return { ...todo, completed: !todo.completed };
}

// Very naive ID generator for demo purposes
function generateId(): TodoId {
  return Math.random().toString(36).substring(2, 10);
}
