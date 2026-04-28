import React, {
  useContext,
} from 'react';

import { StudentContext }
from '../context/StudentContext';

function SortControls() {

  const {
    setSortType,
  } = useContext(StudentContext);

  return (

    <div className="sort-controls">

      <button
        onClick={() =>
          setSortType('default')
        }
      >
        Default
      </button>

      <button
        onClick={() =>
          setSortType('name')
        }
      >
        Sort Name
      </button>

      <button
        onClick={() =>
          setSortType('gpa')
        }
      >
        Sort GPA
      </button>

    </div>
  );
}

export default SortControls;