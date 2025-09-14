const Todo = require("../todo");

describe("Todo List Tests", () => {
  const today = new Date().toISOString().split("T")[0];
  let todos;

  beforeEach(() => {
    todos = [
      new Todo("Test 1", "2025-09-13"), // overdue
      new Todo("Test 2", today),        // due today
      new Todo("Test 3", "2025-09-15")  // due later
    ];
  });

  test("creates a new todo", () => {
    const todo = new Todo("New Task", today);
    expect(todo.title).toBe("New Task");
    expect(todo.dueDate).toBe(today);
    expect(todo.completed).toBe(false);
  });

  test("marks a todo as completed", () => {
    const todo = new Todo("Complete Me", today);
    todo.markAsCompleted();
    expect(todo.completed).toBe(true);
  });

  test("retrieves overdue items", () => {
    const overdueTodos = Todo.overdue(todos, today);
    expect(overdueTodos.length).toBe(1);
    expect(overdueTodos[0].title).toBe("Test 1");
  });

  test("retrieves due today items", () => {
    const dueToday = Todo.dueToday(todos, today);
    expect(dueToday.length).toBe(1);
    expect(dueToday[0].title).toBe("Test 2");
  });

  test("retrieves due later items", () => {
    const dueLater = Todo.dueLater(todos, today);
    expect(dueLater.length).toBe(1);
    expect(dueLater[0].title).toBe("Test 3");
  });
});
