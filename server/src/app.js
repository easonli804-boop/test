import express from "express";
import cors from "cors";
import { createStore } from "./store.js";

export function createApp({ seed = true } = {}) {
  const app = express();
  const store = createStore(seed);

  app.use(cors());
  app.use(express.json());

  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", uptime: process.uptime() });
  });

  app.get("/api/tasks", (_req, res) => {
    res.json(store.list());
  });

  app.post("/api/tasks", (req, res) => {
    try {
      const task = store.add({ title: req.body?.title, done: req.body?.done });
      res.status(201).json(task);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  app.patch("/api/tasks/:id", (req, res) => {
    const updated = store.update(req.params.id, req.body ?? {});
    if (!updated) {
      res.status(404).json({ error: "Task not found" });
      return;
    }
    res.json(updated);
  });

  app.delete("/api/tasks/:id", (req, res) => {
    const removed = store.remove(req.params.id);
    if (!removed) {
      res.status(404).json({ error: "Task not found" });
      return;
    }
    res.status(204).end();
  });

  return app;
}
