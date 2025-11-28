import express from "express";
import cors from "cors";
import { createTodo, toggleTodo, Todo } from "@nokkel/todo-domain";

const app = express();
const PORT = process.env.PORT || 4000;

// In-memory store just for the demo
let todos: Todo[] = [];

// Middleware
app.use(cors());
app.use(express.json());

// Feature flag example: v2 of todo shape (for migration demo)
const TODOS_V2_ENABLED = process.env.TODOS_V2_ENABLED === "true";

// GET /todos
app.get("/todos", (_req, res) => {
  // In a "migration" scenario, this is where you might map
  // old shape to new shape based on a flag.
  res.json({ todos, version: TODOS_V2_ENABLED ? "v2" : "v1" });
});

// POST /todos  { title: string }
app.post("/todos", (req, res) => {
  try {
    const { title } = req.body;
    const todo = createTodo(title);
    todos.push(todo);
    res.status(201).json({ todo });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

// POST /todos/:id/toggle
app.post("/todos/:id/toggle", (req, res) => {
  const { id } = req.params;
  const existing = todos.find((t) => t.id === id);
  if (!existing) {
    return res.status(404).json({ error: "Todo not found" });
  }
  const updated = toggleTodo(existing);
  todos = todos.map((t) => (t.id === id ? updated : t));
  res.json({ todo: updated });
});

app.listen(PORT, () => {
  console.log(`todo-api listening on http://localhost:${PORT}`);
});
