import { useState } from "react";
import { useDeleteTodo } from "../hooks/todos/useDeleteTodo"
import { useUpdateTodo } from "../hooks/todos/useUpdateTodo"

function TodoItem({ todo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(todo?.title || "");
  const [description, setDescription] = useState(todo?.description || "");

  const { mutate: deleteTodo, status: deleteStatus } = useDeleteTodo();
  const { mutate: updateTodo, status: updateStatus } = useUpdateTodo();

  function handleDelete(id) {
    if (confirm("Are you sure you want to delete this todo?")) {
      deleteTodo(id)
    }
  }

  function handleUpdate() {
    if (title === "" || description === "") {
      alert("Both title and description are required fields.");
      return;
    }

    updateTodo(
      { id: todo.id, updatedTodo: { title, description } },
      {
        onSuccess: () => {
          setIsEditing(false);
        }
      }
    );
  }

  function handleCancel() {
    setIsEditing(false);
    setTitle(todo?.title || "");
    setDescription(todo?.description || "");
  }

  if (deleteStatus === "error") throw new Error("Failed to delete todo.");
  if (updateStatus === "error") throw new Error("Failed to update todo.");

  if (deleteStatus === "pending") return <h1>Loading...</h1>
  if (updateStatus === "pending") return <h1>Loading...</h1>

  if (isEditing) {
    return (
      <div className="todo-item">
        <div className="form-group">
          <label>Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          ></textarea>
        </div>

        <div className="todo-actions">
          <button className="btn add-btn" style={{ marginTop: 0 }} onClick={handleUpdate}>Save</button>
          <button className="btn delete-btn" onClick={handleCancel}>Cancel</button>
        </div>
      </div>
    );
  }

  return (
    <div className="todo-item">
      <h3 className="todo-title">{todo?.title}</h3>
      <p className="todo-desc">{todo?.description}</p>

      <div className="todo-actions">
        <button className="btn edit-btn" onClick={() => setIsEditing(true)}>Edit</button>
        <button className="btn delete-btn" onClick={() => handleDelete(todo?.id)}>Delete</button>
      </div>
    </div>
  )
}

export default TodoItem