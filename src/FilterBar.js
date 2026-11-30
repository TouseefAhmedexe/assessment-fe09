import React from 'react';
import PropTypes from 'prop-types';

const FILTERS = ['all', 'pending', 'completed'];

function FilterBar({ filter, onFilterChange }) {
  return (
    <div className="filter-bar">
      {FILTERS.map(function (value) {
        return (
          <button
            key={value}
            className={filter === value ? 'filter-btn active' : 'filter-btn'}
            onClick={function () { onFilterChange(value); }}
          >
            {value.charAt(0).toUpperCase() + value.slice(1)}
          </button>
        );
      })}
    </div>
  );
}

FilterBar.propTypes = {
  filter: PropTypes.string.isRequired,
  onFilterChange: PropTypes.func.isRequired,
};

export default FilterBar;
