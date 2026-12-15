
import React, { useState } from "react";
import "./App.css";

function App() {

  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  // Add Task
  function addTask() {
    if (task === "") {
      alert("Please enter a task");
    } else {
      let newTask = {
        name: task,
        completed: false
      };

      setTasks(tasks.concat(newTask));
      setTask("");
    }
  }

  // Delete Task
  function deleteTask(index) {
    let newTasks = [];

    for (let i = 0; i < tasks.length; i++) {
      if (i !== index) {
        newTasks.push(tasks[i]);
      }
    }

    setTasks(newTasks);
  }

  // Complete Task
  function completeTask(index) {
    let newTasks = [];

    for (let i = 0; i < tasks.length; i++) {
      if (i === index) {
        let newTask = {
          name: tasks[i].name,
          completed: !tasks[i].completed
        };

        newTasks.push(newTask);
      } else {
        newTasks.push(tasks[i]);
      }
    }

    setTasks(newTasks);
  }

  // Edit Task
  function editTask(index) {
    let newName = prompt("Enter new task");

    if (newName !== null && newName !== "") {
      let newTasks = [];

      for (let i = 0; i < tasks.length; i++) {
        if (i === index) {
          let newTask = {
            name: newName,
            completed: tasks[i].completed
          };

          newTasks.push(newTask);
        } else {
          newTasks.push(tasks[i]);
        }
      }

      setTasks(newTasks);
    }
  }

  // Count Tasks
  let pending = 0;
  let completed = 0;

  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].completed === true) {
      completed++;
    } else {
      pending++;
    }
  }

  return (
    <div className="container">

      <h1>To-Do List Application</h1>

      <input
        type="text"
        placeholder="Enter your task"
        value={task}
        onChange={function(e) {
          setTask(e.target.value);
        }}
      />

      <button onClick={addTask}>Add Task</button>

      <h2>My Tasks</h2>

      {tasks.map(function(item, index) {
        return (
          <div className="task" key={index}>

            <input
              type="checkbox"
              checked={item.completed}
              onChange={function() {
                completeTask(index);
              }}
            />

            <span className={item.completed ? "completed" : ""}>
              {item.name}
            </span>

            <button onClick={function() {
              editTask(index);
            }}>
              Edit
            </button>

            <button onClick={function() {
              deleteTask(index);
            }}>
              Delete
            </button>

          </div>
        );
      })}

      <h2>Pending Tasks: {pending}</h2>
      <h2>Completed Tasks: {completed}</h2>

    </div>
  );
}

export default App;
