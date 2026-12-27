
import React, { useState, useEffect } from "react";
import "./App.css";

const API_URL = "http://localhost:5000/api/tasks";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("All");

  // Get Tasks from MongoDB
  useEffect(() => {
    getTasks();
  }, []);

  async function getTasks() {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      alert("Cannot connect to backend");
    }
  }

  // Add Task
  async function addTask() {
    if (task.trim() === "") {
      alert("Please enter a task");
      return;
    }

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: task,
          completed: false
        })
      });

      if (response.ok) {
        setTask("");
        getTasks();
      } else {
        alert("Task not added");
      }
    } catch (error) {
      alert("Error adding task");
    }
  }

  // Delete Task
  async function deleteTask(id) {
    try {
      const response = await fetch(API_URL + "/" + id, {
        method: "DELETE"
      });

      if (response.ok) {
        getTasks();
      }
    } catch (error) {
      alert("Error deleting task");
    }
  }

  // Complete Task
  async function completeTask(item) {
    try {
      const response = await fetch(API_URL + "/" + item._id, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          completed: !item.completed
        })
      });

      if (response.ok) {
        getTasks();
      }
    } catch (error) {
      alert("Error updating task");
    }
  }

  // Edit Task
  async function editTask(item) {
    let newName = prompt("Enter new task", item.name);

    if (newName !== null && newName.trim() !== "") {
      try {
        const response = await fetch(API_URL + "/" + item._id, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            name: newName.trim()
          })
        });

        if (response.ok) {
          getTasks();
        }
      } catch (error) {
        alert("Error editing task");
      }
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

  let total = tasks.length;

  let progress = total === 0
    ? 0
    : Math.round((completed / total) * 100);

  // Filter Tasks
  let visibleTasks = tasks.filter(function(item) {
    if (filter === "Pending") {
      return item.completed === false;
    }

    if (filter === "Completed") {
      return item.completed === true;
    }

    return true;
  });

  return (
    <div className="app">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <div className="brand">
          <span className="logo-icon">✓</span>
          <h2>TaskFlow</h2>
        </div>

        <p className="brand-caption">
          Plan · Organize · Achieve
        </p>

        <p className="side-label">WORKSPACE</p>

        <div className="side-link active">
          <span>⌂</span>
          Dashboard
        </div>

        <div
          className="side-link"
          onClick={function() {
            setFilter("All");
            document.getElementById("my-tasks").scrollIntoView({
              behavior: "smooth"
            });
          }}
        >
          <span>☑</span>
          My Tasks
        </div>

        <div
          className="side-link"
          onClick={function() {
            document.getElementById("progress-card").scrollIntoView({
              behavior: "smooth"
            });
          }}
        >
          <span>▥</span>
          Progress
        </div>

        <div className="sidebar-bottom">

          <div className="sidebar-art">
            <div className="clipboard">📋</div>
            <div className="clock">⏱️</div>
            <span className="sparkle">✦</span>
          </div>

          <h3>Be Productive!</h3>
          <p>One task at a time 💙</p>

        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">

        {/* TOP BAR */}
        <header className="topbar">

          <div className="profile-area">
            <div className="profile">T</div>
          </div>

        </header>

        {/* WELCOME SECTION */}
        <section className="welcome-section">

          <div>
            <p className="welcome-label">
              YOUR PRODUCTIVITY SPACE
            </p>

            <h1>
              My Task <span>Dashboard</span>
            </h1>

            <p className="subtitle">
              Stay organized and complete your goals! 👋
            </p>
          </div>

          <div className="welcome-art">
            <p>Dream Big...</p>
            <h3>Get Things Done!</h3>
            <div className="person-art">👩🏻‍💻</div>
          </div>

        </section>

        {/* STATISTICS */}
        <section className="stats">

          <div className="stat-card total-card">
            <div className="stat-icon">☑</div>
            <div>
              <p>Total Tasks</p>
              <h2>{total}</h2>
              <span>All your activities</span>
            </div>
          </div>

          <div className="stat-card completed-card">
            <div className="stat-icon">✓</div>
            <div>
              <p>Completed Tasks</p>
              <h2>{completed}</h2>
              <span>Successfully finished</span>
            </div>
          </div>

          <div className="stat-card pending-card">
            <div className="stat-icon">◷</div>
            <div>
              <p>Pending Tasks</p>
              <h2>{pending}</h2>
              <span>Tasks to complete</span>
            </div>
          </div>

          <div className="stat-card progress-stat">
            <div className="stat-icon">▥</div>
            <div>
              <p>Progress</p>
              <h2>{progress}%</h2>

              <div className="mini-progress">
                <div style={{ width: progress + "%" }}></div>
              </div>
            </div>
          </div>

        </section>

        {/* DAILY PROGRESS */}
        <section className="progress-card" id="progress-card">

          <div className="progress-heading">

            <div>
              <h2>Daily Progress</h2>
              <p>Track your productivity</p>
            </div>

            <h2 className="percentage">
              {progress}%
            </h2>

          </div>

          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: progress + "%" }}
            ></div>
          </div>

          <p className="progress-note">
            {completed} out of {total} tasks completed
          </p>

        </section>

        {/* ADD TASK */}
        <section className="add-task">

          <span className="input-icon">✎</span>

          <input
            type="text"
            placeholder="Enter a new task..."
            value={task}
            onChange={function(e) {
              setTask(e.target.value);
            }}
            onKeyDown={function(e) {
              if (e.key === "Enter") {
                addTask();
              }
            }}
          />

          <button className="add-btn" onClick={addTask}>
            + Add Task
          </button>

        </section>

        {/* MY TASKS */}
        <section className="task-section" id="my-tasks">

          <div className="section-heading">

            <div className="task-heading-title">
              <span className="task-symbol">☷</span>

              <div>
                <h2>My Tasks</h2>
                <p>Organize your work and stay focused.</p>
              </div>
            </div>

            <span className="task-count">
              {total} Tasks
            </span>

          </div>

          {/* FILTER BUTTONS */}
          <div className="filter-row">

            <div className="filter-buttons">

              <button
                className={filter === "All" ? "filter-btn selected" : "filter-btn"}
                onClick={function() {
                  setFilter("All");
                }}
              >
                All
              </button>

              <button
                className={filter === "Pending" ? "filter-btn selected" : "filter-btn"}
                onClick={function() {
                  setFilter("Pending");
                }}
              >
                Pending
              </button>

              <button
                className={filter === "Completed" ? "filter-btn selected" : "filter-btn"}
                onClick={function() {
                  setFilter("Completed");
                }}
              >
                Completed
              </button>

            </div>

          </div>

          {/* TASK LIST */}
          <div className="task-list">

            {visibleTasks.length === 0 ? (

              <div className="empty-state">
                <div className="empty-icon">📝</div>
                <h3>No tasks found!</h3>
                <p>Add a task and start being productive.</p>
              </div>

            ) : (

              visibleTasks.map(function(item) {

                return (
                  <div className="task-item" key={item._id}>

                    <input
                      type="checkbox"
                      checked={item.completed}
                      onChange={function() {
                        completeTask(item);
                      }}
                    />

                    <span className={
                      item.completed
                        ? "task-name completed"
                        : "task-name"
                    }>
                      {item.name}
                    </span>

                    <span className={
                      item.completed
                        ? "status done"
                        : "status pending"
                    }>
                      {item.completed ? "Completed" : "Pending"}
                    </span>

                    <button
                      className="edit-btn"
                      onClick={function() {
                        editTask(item);
                      }}
                    >
                      ✎ Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={function() {
                        deleteTask(item._id);
                      }}
                    >
                      ▣ Delete
                    </button>

                  </div>
                );

              })

            )}

          </div>

        </section>

        <footer>
          TaskFlow · Plan your work, achieve your goals.
        </footer>

      </main>

    </div>
  );
}

export default App;
