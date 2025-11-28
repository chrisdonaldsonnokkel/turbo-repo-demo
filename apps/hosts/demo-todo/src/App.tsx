import { useEffect, useState } from "react";
import type { Todo } from "@nokkel/todo-domain";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:4000";

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTitle, setNewTitle] = useState("");
  const [loading, setLoading] = useState(false);

  async function fetchTodos() {
    const res = await fetch(`${API_URL}/todos`);
    const data = await res.json();
    setTodos(data.todos);
  }

  useEffect(() => {
    fetchTodos();
  }, []);

  async function addTodo(e: React.FormEvent) {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/todos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: newTitle }),
      });
      const data = await res.json();
      setTodos((prev) => [...prev, data.todo]);
      setNewTitle("");
    } finally {
      setLoading(false);
    }
  }

  async function toggleTodo(id: string) {
    const res = await fetch(`${API_URL}/todos/${id}/toggle`, {
      method: "POST",
    });
    const data = await res.json();
    setTodos((prev) => prev.map((t) => (t.id === id ? data.todo : t)));
  }

  return (
    <div
      style={{ maxWidth: 480, margin: "2rem auto", fontFamily: "system-ui" }}
    >
      <h1>Demo Todo List (monorepo)</h1>
      <form onSubmit={addTodo} style={{ marginBottom: "1rem" }}>
        <input
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Add a todo"
          style={{ padding: "0.5rem", width: "70%" }}
        />
        <button
          type="submit"
          disabled={loading}
          style={{ padding: "0.5rem 1rem", marginLeft: "0.5rem" }}
        >
          {loading ? "Adding..." : "Add"}
        </button>
      </form>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {todos.map((todo) => (
          <li
            key={todo.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "0.5rem 0",
              borderBottom: "1px solid #eee",
            }}
          >
            <span
              style={{
                textDecoration: todo.completed ? "line-through" : "none",
              }}
            >
              {todo.title}
            </span>
            <button onClick={() => toggleTodo(todo.id)}>
              {todo.completed ? "Undo" : "Complete"}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
