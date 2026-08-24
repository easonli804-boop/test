const BASE = "/api";

async function request(path, options) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const body = await res.json();
      if (body?.error) message = body.error;
    } catch {
      // ignore non-JSON error bodies
    }
    throw new Error(message);
  }
  if (res.status === 204) return null;
  return res.json();
}

export const api = {
  listTasks: () => request("/tasks"),
  addTask: (title) =>
    request("/tasks", { method: "POST", body: JSON.stringify({ title }) }),
  toggleTask: (id, done) =>
    request(`/tasks/${id}`, { method: "PATCH", body: JSON.stringify({ done }) }),
  removeTask: (id) => request(`/tasks/${id}`, { method: "DELETE" }),
  health: () => request("/health"),
};
