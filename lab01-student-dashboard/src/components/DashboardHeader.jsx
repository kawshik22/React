import React from 'react';
import PropTypes from 'prop-types';

function DashboardHeader({ title, tagline }) {
  return (
    <header className="dashboard-header">
      <div>
        <h1>{title}</h1>
        <p>{tagline}</p>
      </div>

      <nav>
        <ul className="nav-links">
          <li>Dashboard</li>
          <li>Students</li>
          <li>Courses</li>
          <li>Settings</li>
        </ul>
      </nav>
    </header>
  );
}

DashboardHeader.propTypes = {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
};

export default DashboardHeader;