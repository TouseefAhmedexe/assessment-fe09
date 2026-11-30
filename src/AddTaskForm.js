import React from 'react';
import PropTypes from 'prop-types';

function AddTaskForm({ newTitle, newPriority, onTitleChange, onPriorityChange, onAdd }) {
  return (
    <div className="add-task-form">
      <input
        type="text"
        placeholder="Enter task title"
        value={newTitle}
        onChange={onTitleChange}
      />
      <select value={newPriority} onChange={onPriorityChange}>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <button onClick={onAdd}>Add Task</button>
    </div>
  );
}

AddTaskForm.propTypes = {
  newTitle: PropTypes.string.isRequired,
  newPriority: PropTypes.string.isRequired,
  onTitleChange: PropTypes.func.isRequired,
  onPriorityChange: PropTypes.func.isRequired,
  onAdd: PropTypes.func.isRequired,
};

export default AddTaskForm;
