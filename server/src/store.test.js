import { test } from "node:test";
import assert from "node:assert/strict";
import { createStore } from "./store.js";

test("adds and lists tasks", () => {
  const store = createStore(false);
  const task = store.add({ title: "Write tests" });
  assert.equal(task.title, "Write tests");
  assert.equal(task.done, false);
  assert.equal(store.list().length, 1);
});

test("rejects empty titles", () => {
  const store = createStore(false);
  assert.throws(() => store.add({ title: "   " }), /required/);
});

test("updates and removes tasks", () => {
  const store = createStore(false);
  const task = store.add({ title: "Toggle me" });
  const updated = store.update(task.id, { done: true });
  assert.equal(updated.done, true);
  assert.equal(store.remove(task.id), true);
  assert.equal(store.list().length, 0);
});
