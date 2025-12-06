import { TodoProvider } from "./context/TodoContext";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";

export default function App() {
  return (
    <TodoProvider>
      <div className="app">
        <h2>Todo's List</h2>
        <TodoInput />
        <TodoList />
      </div>
    </TodoProvider>
  );
}
