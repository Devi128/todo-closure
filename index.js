const Todo = require("./todo");

// Utility to format date as YYYY-MM-DD
const formattedDate = (d) => d.toISOString().split("T")[0];

const dateToday = new Date();
const today = formattedDate(dateToday);
const yesterday = formattedDate(new Date(dateToday.setDate(dateToday.getDate() - 1)));
const tomorrow = formattedDate(new Date(dateToday.setDate(dateToday.getDate() + 2))); // +2 because dateToday was changed

const todos = [
  new Todo("Submit assignment", yesterday, false),
  new Todo("Pay rent", today, true),
  new Todo("Service Vehicle", today, false),
  new Todo("File taxes", tomorrow, false),
  new Todo("Pay electric bill", tomorrow, false)
];

console.log("My Todo-list\n");

console.log("Overdue");
console.log(Todo.overdue(todos, today).map(todo => todo.toDisplayableList(today)).join("\n"));
console.log("\nDue Today");
console.log(Todo.dueToday(todos, today).map(todo => todo.toDisplayableList(today)).join("\n"));
console.log("\nDue Later");
console.log(Todo.dueLater(todos, today).map(todo => todo.toDisplayableList(today)).join("\n"));
