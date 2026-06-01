import { useState, useEffect } from "react";

function TodoList() {
  const [task, setTask] = useState("");
  const [desc, setDesc] = useState("");
  const [category, setCategory] = useState("Study");
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(savedTasks);
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (task === "") {
      alert("Please Enter Task");
      return;
    }

    const newTask = {
      task: task,
      desc: desc,
      type: category,
    };

    setTasks([...tasks, newTask]);

    setTask("");
    setDesc("");
    setCategory("Study");
  };

  const deleteTask = (index) => {
    const updatedTasks = tasks.filter((item, i) => i !== index);
    setTasks(updatedTasks);
  };

  return (
    <div className="box">
      <h2>📝 Todo List App</h2>

      <input
        type="text"
        placeholder="Enter Task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <textarea
        placeholder="Enter Description"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
      ></textarea>

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="Study">Study</option>
        <option value="Work">Work</option>
        <option value="Personal">Personal</option>
      </select>

      <button className="addbtn" onClick={addTask}>
        Add Task
      </button>

      <div className="count">
        Total Tasks: {tasks.length}
      </div>

      <div>
        {tasks.map((item, index) => (
          <div className="task" key={index}>
            <h3>{item.task}</h3>
            <p className="desc-text">📝 {item.desc}</p>
            <p>Category: {item.type}</p>

            <button
              className="deletebtn"
              onClick={() => deleteTask(index)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TodoList;
