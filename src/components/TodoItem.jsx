function TodoItem({ todo, index, toggleTodo, deleteTodo }) {
  return (
    <li className="todo">
      <div className="todo-left">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(index)}
        />
        <span className={`todo-text ${todo.completed ? "completed" : ""}`}>
          {todo.text}
        </span>
      </div>
      <button onClick={() => deleteTodo(index)}>🗑️</button>
    </li>
  );
}

export default TodoItem;