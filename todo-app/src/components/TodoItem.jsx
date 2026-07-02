import { useState } from "react";

function TodoItem({ todo, deleteTodo, toggleComplete, editTodo }) {

    const [isEditing, setIsEditing] = useState(false);
    const [newText, setNewText] = useState(todo.text);

    const handleSave = () => {
        if (newText.trim() === "") return;
        editTodo(todo.id, newText);
        setIsEditing(false);
    };

  return (
    <div className="bg-pink-50 border border-pink-200 rounded-xl p-4 flex justify-between items-center mb-3 hover:bg-pink-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-center gap-3">

  <input
    type="checkbox"
    checked={todo.completed}
    onChange={() => toggleComplete(todo.id)}
    className="w-6 h-6 accent-pink-500 cursor-pointer"
  />

{
  isEditing ? (
    <input
      type="text"
      value={newText}
      onChange={(e) => setNewText(e.target.value)}
      className="border border-pink-300 rounded-lg px-2 py-1"
    />
  ) : (
    <span
      className={
        todo.completed
          ? "line-through text-gray-400"
          : "text-gray-700"
      }
    >
      {todo.text}
    </span>
  )
}

</div>

      <div className="flex gap-2">
        {
        isEditing ? (
            <button
            onClick={handleSave}
            className="bg-emerald-400 hover:bg-emerald-500 hover:scale-105 transition-all duration-300 text-white px-3 py-1 rounded-lg"
            >
            Save
            </button>
        ) : (
            <button
            onClick={() => setIsEditing(true)}
            className="bg-amber-300 hover:bg-amber-400 hover:scale-105 transition-all duration-300 text-white px-3 py-1 rounded-lg"
            >
            Edit
            </button>
        )
        }

        <button
        onClick={() => deleteTodo(todo.id)}
        className="bg-red-400 hover:bg-red-500 hover:scale-105 transition-all duration-300 text-white px-3 py-1 rounded-lg"
        >
          Delete
        </button>

      </div>
    </div>
  );
}

export default TodoItem;