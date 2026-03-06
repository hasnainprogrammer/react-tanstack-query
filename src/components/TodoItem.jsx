import { useDeleteTodo } from "../hooks/todos/useDeleteTodo"

function TodoItem({ todo }) {
  const { mutate: deleteTodo, status } = useDeleteTodo();

  function handleDelete(id) {
    if (confirm("Are you sure you want to delete this todo?")) {
      deleteTodo(id)
    }
  }

  if (status === "error") throw new Error("Failed to delete todo.");

  if (status === "pending") return <h1>Loading...</h1>

  return (
    <div className="todo-item">
      <h3 className="todo-title">{todo?.title}</h3>
      <p className="todo-desc">{todo?.description}</p>

      <div className="todo-actions">
        <button className="btn edit-btn">Edit</button>
        <button className="btn delete-btn" onClick={() => handleDelete(todo?.id)}>Delete</button>
      </div>
    </div>
  )
}

export default TodoItem