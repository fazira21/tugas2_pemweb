import { useState } from "react";

function TodoForm({ addTodo }) {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
  e.preventDefault();

  if (text.trim() === "") return;

  addTodo(text);

  setText("");
};

  return (
    <form onSubmit={handleSubmit} className="flex gap-3 mb-6">
      <input
        type="text"
        placeholder="Add a new task..."
        className="flex-1 border border-pink-300 rounded-xl px-4 py-4 placeholder:text-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-pink-400 transition-all duration-300"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button
        type="submit"
        className="bg-pink-400 hover:bg-pink-500 text-white px-5 py-3 rounded-xl transition"
      >
        Add
      </button>
    </form>
  );
}

export default TodoForm;