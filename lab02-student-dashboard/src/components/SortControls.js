import React from 'react';
import PropTypes from 'prop-types';

function SortControls({ setSortType }) {
  return (
    <div className="sort-controls">

      <button onClick={() => setSortType('default')}>
        Default
      </button>

      <button onClick={() => setSortType('name')}>
        Name A-Z
      </button>

      <button onClick={() => setSortType('gpa')}>
        GPA High-Low
      </button>

    </div>
  );
}

SortControls.propTypes = {
  setSortType: PropTypes.func.isRequired,
};

export default SortControls;