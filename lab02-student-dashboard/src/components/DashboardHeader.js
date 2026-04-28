import React from 'react';
import PropTypes from 'prop-types';

function DashboardHeader({ title, tagline, favoriteCount }) {

  return (
    <header className="dashboard-header">

      <div>
        <h1>{title}</h1>
        <p>{tagline}</p>
      </div>

      <div className="favorite-box">
        Favorites: {favoriteCount}
      </div>

    </header>
  );
}

DashboardHeader.propTypes = {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
  favoriteCount: PropTypes.number.isRequired,
};

export default DashboardHeader;