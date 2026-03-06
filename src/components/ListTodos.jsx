import TodoItem from "./TodoItem";
import { useTodos } from "../hooks/todos/useTodos";

function ListTodos() {
  const { data: todos, error, isLoading } = useTodos();

  if (error) throw new Error("Failed to fetch todos.");

  if (isLoading) return <h1>Loading...</h1>;

  if (!todos?.length) return <h2 className="no-todos">No Todos so far :)</h2>

  return (
    <div className="todo-list">
      <h2>Your Todos</h2>

      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
}

export default ListTodos;
