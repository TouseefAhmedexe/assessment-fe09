import React, { useState } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Buy groceries', completed: false, priority: 'medium' },
    { id: 2, title: 'Read a book', completed: true, priority: 'low' },
    { id: 3, title: 'Complete React assignment', completed: false, priority: 'high' },
  ]);

  return (
    <div className="app">
      <h1>Task Manager</h1>
      <ul className="task-list">
        {tasks.map(function (task) {
          return (
            <li key={task.id} className="task-item">
              <span className="task-title">{task.title}</span>
              <span className="task-priority">Priority: {task.priority}</span>
              <span className="task-status">
                {task.completed ? 'Completed' : 'Pending'}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default App;
