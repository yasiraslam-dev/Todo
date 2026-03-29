function TodoInput({ input, setInput, addTodo }) {
  return (
    <div className="input-group">
      <input
        className="input"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add task..."
      />
      <button className="add-btn" onClick={addTodo}>
        ➕
      </button>
    </div>
  );
}

export default TodoInput;