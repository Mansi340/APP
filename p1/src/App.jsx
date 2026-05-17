import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));

    if (savedTasks) {
      setTasks(savedTasks);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (task === "") return;

    const newTask = {
      text: task,
      completed: false,
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString(),
    };

    setTasks([...tasks, newTask]);

    setTask("");
  };

  const deleteTask = (index) => {
    const newTasks = tasks.filter((item, i) => i !== index);

    setTasks(newTasks);
  };

  const editTask = (index) => {
    const updatedTask = prompt("Edit your task");

    if (updatedTask === null) return;

    const updatedTasks = [...tasks];

    updatedTasks[index].text = updatedTask;

    setTasks(updatedTasks);
  };

  const toggleComplete = (index) => {
    const updatedTasks = [...tasks];

    updatedTasks[index].completed = !updatedTasks[index].completed;

    setTasks(updatedTasks);
  };

  const completedTasks = tasks.filter((item) => item.completed).length;

  const pendingTasks = tasks.length - completedTasks;

  return (
    <div
      className="container"
      style={{
        background: darkMode ? "#222" : "white",

        color: darkMode ? "white" : "black",
      }}
    >
      <h1>To-Do App 🚀</h1>

      <button onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "Light Mode ☀️" : "Dark Mode 🌙"}
      </button>

      <div style={{ marginTop: "20px" }}>
        <h3>Total Tasks: {tasks.length}</h3>

        <h3>Completed: {completedTasks}</h3>

        <h3>Pending: {pendingTasks}</h3>
      </div>

      <input
        type="text"
        placeholder="Search Task"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="input-box">
        <input
          type="text"
          placeholder="Enter Task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={addTask}>Add</button>
      </div>

      <ul>
        {tasks
          .filter((item) =>
            item.text.toLowerCase().includes(search.toLowerCase()),
          )
          .map((item, index) => (
            <li key={index}>
              <span
                onClick={() => toggleComplete(index)}
                style={{
                  textDecoration: item.completed ? "line-through" : "none",

                  cursor: "pointer",
                }}
              >
                <div>
                  {item.text}

                  <br />

                  <small>
                    {item.date}
                    {" | "}
                    {item.time}
                  </small>
                </div>
              </span>

              <div>
                <button onClick={() => editTask(index)}>Edit</button>

                <button onClick={() => deleteTask(index)}>Delete</button>
              </div>
            </li>
          ))}
      </ul>
    </div>
  );
}

export default App;
