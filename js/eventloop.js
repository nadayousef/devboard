function makeCounter(name) {
  let count = 0;
  return {
    increment() {
      count++;
      console.log(`[${name}] count is now: ${count}`);
    },
    decrement() {
      count--;
      console.log(`[${name}] count is now: ${count}`);
    },
    getCount() {
      return count;
    },
  };
}
const counterA = makeCounter("A");
const counterB = makeCounter("B");
counterA.increment();
counterB.increment();
counterB.increment();
console.log(counterA.getCount(), counterB.getCount());

function processTask(task, onSuccess, onError) {
  if (task.title && task.title.length > 0) {
    onSuccess(task);
    return;
  }
  onError("Task title is required'");
}

processTask(
  { title: "learn JS" },
  (task) => {
    console.log("success", task.title);
  },
  (msg) => {
    console.log(msg);
  },
);
function demonstrateEventLoop() {
  console.log("1 — synchronous start");
  setTimeout(() => {
    console.log("2-macro task (settimout)");
  }, 0);

  Promise.resolve().then(() => {
    console.log("3-microtask (promise)");
  });
  console.log("4 — synchronous end");
}
function debounce(callback, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      callback(...args);
    }, delay);
  };
}
export { makeCounter, processTask, demonstrateEventLoop, debounce };
