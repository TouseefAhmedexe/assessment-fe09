import React, { useState } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Buy groceries', completed: false, priority: 'medium' },
    { id: 2, title: 'Read a book', completed: true, priority: 'low' },
    { id: 3, title: 'Complete React assignment', completed: false, priority: 'high' },
  ]);

  const [newTitle, setNewTitle] = useState('');
  const [newPriority, setNewPriority] = useState('medium');
  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState('');
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  function addTask() {
    if (newTitle.trim() === '') {
      return;
    }
    const task = {
      id: Date.now(),
      title: newTitle.trim(),
      completed: false,
      priority: newPriority,
    };
    setTasks(function (prevTasks) {
      return [...prevTasks, task];
    });
    setNewTitle('');
    setNewPriority('medium');
  }

  function deleteTask(id) {
    setTasks(function (prevTasks) {
      return prevTasks.filter(function (task) {
        return task.id !== id;
      });
    });
  }

  function toggleCompleted(id) {
    setTasks(function (prevTasks) {
      return prevTasks.map(function (task) {
        if (task.id === id) {
          return { ...task, completed: !task.completed };
        }
        return task;
      });
    });
  }

  function startEditing(task) {
    setEditingId(task.id);
    setEditingTitle(task.title);
  }

  function saveTitle(id) {
    if (editingTitle.trim() === '') {
      return;
    }
    setTasks(function (prevTasks) {
      return prevTasks.map(function (task) {
        if (task.id === id) {
          return { ...task, title: editingTitle.trim() };
        }
        return task;
      });
    });
    setEditingId(null);
    setEditingTitle('');
  }

  function cancelEditing() {
    setEditingId(null);
    setEditingTitle('');
  }

  function changePriority(id, priority) {
    setTasks(function (prevTasks) {
      return prevTasks.map(function (task) {
        if (task.id === id) {
          return { ...task, priority: priority };
        }
        return task;
      });
    });
  }

  function getFilteredTasks() {
    if (filter === 'completed') {
      return tasks.filter(function (task) {
        return task.completed === true;
      });
    }
    if (filter === 'pending') {
      return tasks.filter(function (task) {
        return task.completed === false;
      });
    }
    return tasks;
  }

  const filteredTasks = getFilteredTasks().filter(function (task) {
    return task.title.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const totalCount = tasks.length;
  const completedCount = tasks.filter(function (task) { return task.completed; }).length;
  const pendingCount = tasks.filter(function (task) { return !task.completed; }).length;

  return (
    <div className="app">
      <h1>Task Manager</h1>

      <div className="add-task-form">
        <input
          type="text"
          placeholder="Enter task title"
          value={newTitle}
          onChange={function (e) {
            setNewTitle(e.target.value);
          }}
        />
        <select
          value={newPriority}
          onChange={function (e) {
            setNewPriority(e.target.value);
          }}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <button onClick={addTask}>Add Task</button>
      </div>

      <div className="task-counts">
        <span>Total: {totalCount}</span>
        <span>Completed: {completedCount}</span>
        <span>Pending: {pendingCount}</span>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search tasks..."
          value={searchQuery}
          onChange={function (e) {
            setSearchQuery(e.target.value);
          }}
        />
      </div>

      <div className="filter-bar">
        <button
          className={filter === 'all' ? 'filter-btn active' : 'filter-btn'}
          onClick={function () { setFilter('all'); }}
        >
          All
        </button>
        <button
          className={filter === 'pending' ? 'filter-btn active' : 'filter-btn'}
          onClick={function () { setFilter('pending'); }}
        >
          Pending
        </button>
        <button
          className={filter === 'completed' ? 'filter-btn active' : 'filter-btn'}
          onClick={function () { setFilter('completed'); }}
        >
          Completed
        </button>
      </div>

      <ul className="task-list">
        {filteredTasks.length === 0 ? (
          <li className="empty-state">No tasks to show.</li>
        ) : (
          filteredTasks.map(function (task) {
          return (
            <li key={task.id} className={task.completed ? 'task-item completed' : 'task-item'}>
              {editingId === task.id ? (
                <div className="edit-row">
                  <input
                    type="text"
                    value={editingTitle}
                    onChange={function (e) {
                      setEditingTitle(e.target.value);
                    }}
                  />
                  <button
                    className="btn-save"
                    onClick={function () {
                      saveTitle(task.id);
                    }}
                  >
                    Save
                  </button>
                  <button className="btn-cancel" onClick={cancelEditing}>
                    Cancel
                  </button>
                </div>
              ) : (
                <>
                  <span className="task-title">{task.title}</span>
                  <select
                    className="priority-select"
                    value={task.priority}
                    onChange={function (e) {
                      changePriority(task.id, e.target.value);
                    }}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                  <span className="task-status">
                    {task.completed ? 'Completed' : 'Pending'}
                  </span>
                  <button
                    className="btn-edit"
                    onClick={function () {
                      startEditing(task);
                    }}
                  >
                    Edit
                  </button>
                  <button
                    className="btn-toggle"
                    onClick={function () {
                      toggleCompleted(task.id);
                    }}
                  >
                    {task.completed ? 'Mark Pending' : 'Mark Complete'}
                  </button>
                  <button
                    className="btn-delete"
                    onClick={function () {
                      deleteTask(task.id);
                    }}
                  >
                    Delete
                  </button>
                </>
              )}
            </li>
          );
        })
        )}
      </ul>
    </div>
  );
}

export default App;
