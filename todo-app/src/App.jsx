import { useState, useEffect } from "react";
import Header from "./components/Header";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

function App() {
  const [todos, setTodos] = useState([]);

  const addTodo = (text) => {
  const newTodo = {
    id: Date.now(),
    text: text,
    completed: false,
  };

  setTodos([...todos, newTodo]);
};

  const deleteTodo = (id) => {
  const updatedTodos = todos.filter((todo) => todo.id !== id);
  setTodos(updatedTodos);
};

  const toggleComplete = (id) => {
  const updatedTodos = todos.map((todo) =>
    todo.id === id
      ? { ...todo, completed: !todo.completed }
      : todo
  );

  setTodos(updatedTodos);
};

  const remainingTodos = todos.filter((todo) => !todo.completed).length;
  useEffect(() => {
    document.title = `🌸 Todo (${remainingTodos})`;
  }, [remainingTodos]);

  const editTodo = (id, newText) => {
  const updatedTodos = todos.map((todo) =>
    todo.id === id
      ? { ...todo, text: newText }
      : todo
  );

  setTodos(updatedTodos);
};

  return (
    <div className="min-h-screen bg-pink-50 flex justify-center items-center p-6">
      <div className="bg-white shadow-xl rounded-3xl p-8 w-full max-w-xl border border-pink-200">

        <Header />

        <TodoForm addTodo={addTodo} />

        <TodoList
        todos={todos}
        deleteTodo={deleteTodo}
        toggleComplete={toggleComplete}
        editTodo={editTodo}
        />

        <div className="flex justify-center mt-6">
          <div className="bg-pink-100 text-pink-600 px-5 py-2 rounded-full font-semibold shadow-sm">
            🌸 Remaining Tasks: {remainingTodos}
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;