import TodoItem from "./TodoItem";

function TodoList({todos, deleteTodo, toggleComplete, editTodo,}) {
  return (
    <div
    className={`${
        todos.length > 5
        ? "max-h-[430px] overflow-y-auto pr-2"
        : ""
    }`}
    >
      {todos.map((todo) => (
        <TodoItem
        key={todo.id}
        todo={todo}
        deleteTodo={deleteTodo}
        toggleComplete={toggleComplete}
        editTodo={editTodo}
        />
      ))}
    </div>
  );
}

export default TodoList;