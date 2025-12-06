import { useState } from "react";
import { useTodos } from "../context/TodoContext";

export default function TodoItem({ todo }) {
  const { dispatch } = useTodos();
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(todo.text);

  const toggle = () => dispatch({ type: "TOGGLE_TODO", payload: todo.id });
  const remove = () => dispatch({ type: "DELETE_TODO", payload: todo.id });

  const saveEdit = () => {
    const trimmed = text.trim();
    if (trimmed === "") return; // prevent empty
    dispatch({ type: "EDIT_TODO", payload: { id: todo.id, text: trimmed } });
    setIsEditing(false);
  };

  return (
    <li className={todo.completed ? "completed" : ""}>
      <label style={{ display: "flex", alignItems: "center", gap: 8, flex: 1 }}>
        <input
          type="checkbox"
          checked={!!todo.completed}
          onChange={toggle}
          aria-label={`Mark ${todo.text} completed`}
        />

        {isEditing ? (
          <input
            className="edit-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") saveEdit();
              if (e.key === "Escape") {
                setText(todo.text);
                setIsEditing(false);
              }
            }}
            onBlur={saveEdit}
            autoFocus
          />
        ) : (
          <span
            onDoubleClick={() => setIsEditing(true)}
            style={{ flex: 1, cursor: "default" }}
            title="Double-click to edit"
          >
            {todo.text}
          </span>
        )}
      </label>

      <div className="actions">
        <button onClick={() => setIsEditing((s) => !s)}>
          {isEditing ? "Save" : "Edit"}
        </button>
        <button onClick={remove}>Delete</button>
      </div>
    </li>
  );
}
