import type { Todo } from "./types.js";
import { initTodos } from "./initTodos.js";

const sortTodo: Todo[] = [...initTodos].sort((a, b) => {
  if (a.priority !== b.priority) {
    return b.priority - a.priority;
  }
  if (a.deadline === null && b.deadline === null) {
    return 0;
  }
  if (a.deadline === null) {
    return 1;
  }
  if (b.deadline === null) {
    return -1;
  }
  return a.deadline.getTime() - b.deadline.getTime();
});

console.log(JSON.stringify(initTodos, null, 2));
console.log(JSON.stringify(sortTodo, null, 2));
