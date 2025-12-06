import { useState } from "react";
import { useTodos } from "../context/TodoContext";

export default function TodoInput() {
  const [text, setText] = useState("");
  const { dispatch } = useTodos();

  const handleAdd = () => {
    const trimmed = text.trim();
    if (trimmed === "") return;
    dispatch({ type: "ADD_TODO", payload: trimmed });
    setText("");
  };

  return (
    <div className="todo-input">
      <input
        type="text"
        placeholder="Enter new todo..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleAdd()}
        aria-label="Add todo"
      />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
}
