import { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState("");

  const addTodo = () => {
    if (task.trim() === "") return;
if(todos.includes(task)){alert("task already exists!")
  return;
}
    setTodos([...todos, task]);
    setTask("");
  };

  const deleteTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };
  const clearAll = () => {
    setTodos([]);
  }

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>📝 Todo App</h1>

      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter a task"
      />

      <button onClick={addTodo} style={{ marginLeft: "10px" }}>
        Add
      </button>
      <br/><br/>
      {todos.length === 0?(<p> no tasks available</p>): (<>
      <ul style={{ listStyle:"none" ,padding: 0}}>
        {todos.map((todo, index) => (
          <li key={index} style={{ marginTop: "10px" }}>
            {todo}
            <button
              onClick={() => deleteTodo(index)}
              style={{ marginLeft: "10px" }}
            >
              ❌
            </button>
          </li>
        ))}
        </ul>
        <button onClick={clearAll}>Clear All</button>
        </>
      )}
    </div>
  );
}
export default App;