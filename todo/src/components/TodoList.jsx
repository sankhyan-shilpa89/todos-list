import TodoItem from "./TodoItem";
import { useTodos } from "../context/TodoContext";

export default function TodoList() {
  const { todos, dispatch } = useTodos();

  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <div className="todo-list">
      {todos.length === 0 ? (
        <p className="empty">No todos yet — add one!</p>
      ) : (
        <ul>
          {todos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} />
          ))}
        </ul>
      )}

      {completedCount > 0 && (
        <button
          className="clear-btn"
          onClick={() => dispatch({ type: "CLEAR_COMPLETED" })}
        >
          Clear Completed ({completedCount})
        </button>
      )}
    </div>
  );
}
