import React from 'react';
import PropTypes from 'prop-types';

function StatBadge({ label, value }) {

  return (
    <div className="stat-badge">
      <h4>{label}</h4>
      <p>{value}</p>
    </div>
  );
}

StatBadge.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.number,
  ]).isRequired,
};

export default StatBadge;