import { useState } from "react";
import { useCreateTodo } from "../hooks/todos/useCreateTodo";

function AddTodo() {
  const [title, setTitle] = useState("");
  const [description, setDesription] = useState("");

  const { mutate: createTodo, status } = useCreateTodo();

  function handleSubmit(e) {
    e.preventDefault();

    if (title === "" || description === "") {
      alert("Both title and description are required fields.");
      return;
    }

    const newTodo = { title, description };
    createTodo(newTodo);
    setTitle("");
    setDesription("");
  }

  if (status === "error") throw new Error("Failed to create todo.");

  if (status === "pending") return <h1>Loading...</h1>

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="title">Title</label>
        <input
          type="text"
          id="title"
          placeholder="Buy some coffee"
          value={title}
          onChange={(e) => {
            console.log('e', e.target)
            setTitle(e.target.value)
          }
          }
        />
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          type="text"
          id="description"
          placeholder="Buy some coffee to avoid sleep and to burn the production :)"
          rows={5}
          value={description}
          onChange={(e) => setDesription(e.target.value)}
        ></textarea>
      </div>

      <button type="submit" className="btn add-btn">
        Add Todo
      </button>
    </form>
  );
}

export default AddTodo;
