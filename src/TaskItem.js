import React from 'react';
import PropTypes from 'prop-types';

function TaskItem({ task, editingId, editingTitle, onStartEditing, onEditingTitleChange, onSaveTitle, onCancelEditing, onToggleCompleted, onChangePriority, onDelete }) {
  if (editingId === task.id) {
    return (
      <li className={task.completed ? 'task-item completed' : 'task-item'}>
        <div className="edit-row">
          <input
            type="text"
            value={editingTitle}
            onChange={onEditingTitleChange}
          />
          <button className="btn-save" onClick={function () { onSaveTitle(task.id); }}>
            Save
          </button>
          <button className="btn-cancel" onClick={onCancelEditing}>
            Cancel
          </button>
        </div>
      </li>
    );
  }

  return (
    <li className={task.completed ? 'task-item completed' : 'task-item'}>
      <span className="task-title">{task.title}</span>
      <select
        className="priority-select"
        value={task.priority}
        onChange={function (e) { onChangePriority(task.id, e.target.value); }}
      >
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <span className="task-status">
        {task.completed ? 'Completed' : 'Pending'}
      </span>
      <button className="btn-edit" onClick={function () { onStartEditing(task); }}>
        Edit
      </button>
      <button className="btn-toggle" onClick={function () { onToggleCompleted(task.id); }}>
        {task.completed ? 'Mark Pending' : 'Mark Complete'}
      </button>
      <button className="btn-delete" onClick={function () { onDelete(task.id); }}>
        Delete
      </button>
    </li>
  );
}

TaskItem.propTypes = {
  task: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    completed: PropTypes.bool.isRequired,
    priority: PropTypes.string.isRequired,
  }).isRequired,
  editingId: PropTypes.number,
  editingTitle: PropTypes.string.isRequired,
  onStartEditing: PropTypes.func.isRequired,
  onEditingTitleChange: PropTypes.func.isRequired,
  onSaveTitle: PropTypes.func.isRequired,
  onCancelEditing: PropTypes.func.isRequired,
  onToggleCompleted: PropTypes.func.isRequired,
  onChangePriority: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default TaskItem;
