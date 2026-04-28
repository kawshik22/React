import React from 'react';

function StatBadge({
  label,
  value,
}) {

  return (

    <div className="stat-badge">

      <h4>{label}</h4>

      <p>{value}</p>

    </div>
  );
}

export default StatBadge;