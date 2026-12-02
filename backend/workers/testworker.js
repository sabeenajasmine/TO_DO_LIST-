
import { parentPort, workerData } from "worker_threads";

const tasks = workerData;

const total = tasks.length;

const completed = tasks.filter(
  (task) => task.completed === true
).length;

const pending = total - completed;

parentPort.postMessage({
  total,
  completed,
  pending
});
