import { randomUUID } from "node:crypto";

// Simple in-memory data store. Swap for a real database when persistence is needed.
export function createStore(seed = true) {
  const tasks = new Map();

  function add({ title, done = false }) {
    const trimmed = String(title ?? "").trim();
    if (!trimmed) {
      throw new Error("Task title is required");
    }
    const task = {
      id: randomUUID(),
      title: trimmed,
      done: Boolean(done),
      createdAt: new Date().toISOString(),
    };
    tasks.set(task.id, task);
    return task;
  }

  function list() {
    return [...tasks.values()].sort((a, b) =>
      a.createdAt < b.createdAt ? 1 : -1
    );
  }

  function get(id) {
    return tasks.get(id) ?? null;
  }

  function update(id, patch) {
    const existing = tasks.get(id);
    if (!existing) return null;
    const next = {
      ...existing,
      ...(patch.title !== undefined ? { title: String(patch.title).trim() } : {}),
      ...(patch.done !== undefined ? { done: Boolean(patch.done) } : {}),
    };
    tasks.set(id, next);
    return next;
  }

  function remove(id) {
    return tasks.delete(id);
  }

  if (seed) {
    add({ title: "Explore the Cloud Agent environment", done: true });
    add({ title: "Run the app end to end" });
    add({ title: "Ship something great" });
  }

  return { add, list, get, update, remove };
}
