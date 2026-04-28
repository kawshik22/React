import React from 'react';
import PropTypes from 'prop-types';

function SearchBar({ query, setQuery }) {
  return (
    <input
      type="text"
      placeholder="Search by name or major..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      className="search-bar"
    />
  );
}

SearchBar.propTypes = {
  query: PropTypes.string.isRequired,
  setQuery: PropTypes.func.isRequired,
};

export default SearchBar;