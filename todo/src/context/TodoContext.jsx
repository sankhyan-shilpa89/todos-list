import { createContext, useContext, useEffect, useReducer } from "react";

const TodoContext = createContext();

function todoReducer(state, action) {
  switch (action.type) {
    case "LOAD":
      return action.payload || [];
    case "ADD_TODO":
      return [
        { id: Date.now(), text: action.payload, completed: false },
        ...state,
      ];
    case "TOGGLE_TODO":
      return state.map((t) =>
        t.id === action.payload ? { ...t, completed: !t.completed } : t
      );
    case "DELETE_TODO":
      return state.filter((t) => t.id !== action.payload);
    case "EDIT_TODO":
      return state.map((t) =>
        t.id === action.payload.id ? { ...t, text: action.payload.text } : t
      );
    case "CLEAR_COMPLETED":
      return state.filter((t) => !t.completed);
    default:
      return state;
  }
}

function init() {
  try {
    const raw = localStorage.getItem("todos_v1");
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    console.error("Failed to parse todos from localStorage", e);
    return [];
  }
}

export function TodoProvider({ children }) {
  const [todos, dispatch] = useReducer(todoReducer, undefined, init);

  useEffect(() => {
    try {
      localStorage.setItem("todos_v1", JSON.stringify(todos));
    } catch (e) {
      console.error("Failed to save todos", e);
    }
  }, [todos]);

  return (
    <TodoContext.Provider value={{ todos, dispatch }}>
      {children}
    </TodoContext.Provider>
  );
}

export const useTodos = () => {
  const ctx = useContext(TodoContext);
  if (!ctx) throw new Error("useTodos must be used inside TodoProvider");
  return ctx;
};

export default TodoContext;
