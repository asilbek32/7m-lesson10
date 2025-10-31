import { useState, useEffect } from "react";

function App() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [todos, setTodos] = useState([]);
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("todo") || "[]");

    if (Array.isArray(saved)) {
      setTodos(saved);
    } else {
      setTodos([]);
      localStorage.setItem("todo", "[]");
    }
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
      alert("Iltimos, title va descriptionni to‘ldiring!");
      return;
    }

    const newTodo = { title, description };
    const updated = [...todos, newTodo];

    setTodos(updated);
    localStorage.setItem("todo", JSON.stringify(updated));

    setTitle("");
    setDescription("");
  };

  const deleteTodo = (index: number) => {
    const filtered = todos.filter((_, i) => i !== index);
    setTodos(filtered);
    localStorage.setItem("todo", JSON.stringify(filtered));
  };

  const startEdit = (index: number) => {
    setEditIndex(index);
    setEditTitle(todos[index].title);
    setEditDescription(todos[index].description);
  };

  const saveEdit = (index: number) => {
    const updatedTodos = todos.map((todo, i) =>
      i === index ? { title: editTitle, description: editDescription } : todo
    );
    setTodos(updatedTodos);
    localStorage.setItem("todo", JSON.stringify(updatedTodos));
    setEditIndex(null);
    setEditTitle("");
    setEditDescription("");
  };

  const cancelEdit = () => {
    setEditIndex(null);
    setEditTitle("");
    setEditDescription("");
  };

  return (
    <div className="w-[50%] m-auto mt-[50px]">
      <form
        onSubmit={submit}
        className="flex flex-col justify-center gap-5 w-full"
      >
        <input
          className="outline-none border rounded-[5px] px-2 py-1"
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          className="outline-none border rounded-[5px] px-2 py-1"
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button
          type="submit"
          className="bg-blue-500 text-white rounded py-1 hover:bg-blue-600 cursor-pointer"
        >
          Add
        </button>
      </form>

      <div className="mt-5 flex flex-col gap-3">
        {todos.length === 0 && <p>Hozircha hech narsa yo‘q</p>}

        {todos.map((todo, index) => (
          <div
            key={index}
            className="flex justify-between items-center border rounded px-3 py-2 shadow-sm"
          >
            {editIndex === index ? (
              <div className="flex flex-col gap-2 w-full">
                <input
                  className="border px-2 py-1 rounded"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                />
                <input
                  className="border px-2 py-1 rounded"
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                />
                <div className="flex gap-2">
                  <button
                    onClick={() => saveEdit(index)}
                    className="bg-green-500 text-white px-2 rounded hover:bg-green-600 cursor-pointer"
                  >
                    Save
                  </button>
                  <button
                    onClick={cancelEdit}
                    className="bg-gray-400 text-white px-2 rounded hover:bg-gray-500 cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex gap-2 items-center">
                  <h3 className="font-bold">{todo.title}</h3>
                  <p className="text-sm text-gray-600">{todo.description}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => deleteTodo(index)}
                    className="text-red-500 hover:text-red-700 cursor-pointer"
                  >
                    ❌
                  </button>
                  <button
                    onClick={() => startEdit(index)}
                    className="outline-none border px-2 cursor-pointer rounded-[5px]"
                  >
                    edit
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
