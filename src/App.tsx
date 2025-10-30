import { useState, useEffect, type FormEvent } from "react";

function App() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("todo") || "[]");
    console.log(saved);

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

  const deleteTodo = (index) => {
    const filtered = todos.filter((_, i) => i !== index);
    setTodos(filtered);
    localStorage.setItem("todo", JSON.stringify(filtered));
  };

  const update = (index) => {
    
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
                onClick={() => update(index)}
                className="outline-none border px-1 cursor-pointer rounded-[5px] "
              >
                edit
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
