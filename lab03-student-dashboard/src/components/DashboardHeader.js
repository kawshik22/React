import React, { useContext } from 'react';

import { ThemeContext }
from '../context/ThemeContext';

import { StudentContext }
from '../context/StudentContext';

function DashboardHeader() {

  const { theme, toggleTheme } =
    useContext(ThemeContext);

  const { favoriteCount, students } =
    useContext(StudentContext);

  return (

    <header
      className={`dashboard-header ${theme}`}
    >

      <div>

        <h1>Student Dashboard</h1>

        <p>
          Full Interactive Student Management
        </p>

      </div>

      <div className="header-actions">

        <h3>
          Favorites: {favoriteCount}
        </h3>

        <h3>
          Students: {students.length}
        </h3>

        <button onClick={toggleTheme}>
          {theme === 'light'
            ? 'Dark Mode'
            : 'Light Mode'}
        </button>

      </div>

    </header>
  );
}

export default DashboardHeader;