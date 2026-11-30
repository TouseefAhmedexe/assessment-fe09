import React, { useState } from 'react';
import './App.css';
import AddTaskForm from './AddTaskForm';
import FilterBar from './FilterBar';
import TaskItem from './TaskItem';

let nextId = 4;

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
      id: nextId,
      title: newTitle.trim(),
      completed: false,
      priority: newPriority,
    };
    nextId = nextId + 1;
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

  function handleFilterChange(value) {
    setFilter(value);
    setEditingId(null);
    setEditingTitle('');
  }

  function handleSearchChange(e) {
    setSearchQuery(e.target.value);
    setEditingId(null);
    setEditingTitle('');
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

  function getEmptyMessage() {
    if (tasks.length === 0) {
      return 'No tasks yet. Add a task above.';
    }
    if (searchQuery !== '') {
      return 'No tasks match your search.';
    }
    return 'No tasks in this category.';
  }

  return (
    <div className="app">
      <h1>Task Manager</h1>

      <AddTaskForm
        newTitle={newTitle}
        newPriority={newPriority}
        onTitleChange={function (e) { setNewTitle(e.target.value); }}
        onPriorityChange={function (e) { setNewPriority(e.target.value); }}
        onAdd={addTask}
      />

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
          onChange={handleSearchChange}
        />
      </div>

      <FilterBar filter={filter} onFilterChange={handleFilterChange} />

      <ul className="task-list">
        {filteredTasks.length === 0 && (
          <li className="empty-state">{getEmptyMessage()}</li>
        )}
        {filteredTasks.map(function (task) {
          return (
            <TaskItem
              key={task.id}
              task={task}
              editingId={editingId}
              editingTitle={editingTitle}
              onStartEditing={startEditing}
              onEditingTitleChange={function (e) { setEditingTitle(e.target.value); }}
              onSaveTitle={saveTitle}
              onCancelEditing={cancelEditing}
              onToggleCompleted={toggleCompleted}
              onChangePriority={changePriority}
              onDelete={deleteTask}
            />
          );
        })}
      </ul>
    </div>
  );
}

export default App;
