class Todo {
  constructor(title, dueDate, completed = false) {
    this.title = title;
    this.dueDate = dueDate; // format: YYYY-MM-DD
    this.completed = completed;
  }

  markAsCompleted() {
    this.completed = true;
  }

  toDisplayableList(today) {
    const checkbox = this.completed ? "[x]" : "[ ]";
    const displayDate = this.dueDate === today ? "" : ` ${this.dueDate}`;
    return `${checkbox} ${this.title}${displayDate}`;
  }

  static overdue(todos, today) {
    return todos.filter(todo => todo.dueDate < today);
  }

  static dueToday(todos, today) {
    return todos.filter(todo => todo.dueDate === today);
  }

  static dueLater(todos, today) {
    return todos.filter(todo => todo.dueDate > today);
  }
}

module.exports = Todo;
