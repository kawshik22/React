import React, { useState } from 'react';
import PropTypes from 'prop-types';
import CourseTag from './CourseTag';
import StatBadge from './StatBadge';

function StudentCard({
  name,
  id,
  avatar,
  gpa,
  major,
  credits,
  courses,
  onFavoriteChange,
}) {

  const [favorite, setFavorite] = useState(false);

  const toggleFavorite = () => {

    const newValue = !favorite;

    setFavorite(newValue);

    onFavoriteChange(newValue);
  };

  return (
    <div className="student-card">

      <img src={avatar} alt={name} className="avatar" />

      <h2>{name}</h2>

      <p>ID: {id}</p>

      <p>Major: {major}</p>

      <div className="stats-container">
        <StatBadge label="GPA" value={gpa} />
        <StatBadge label="Credits" value={credits} />
      </div>

      <div className="course-container">
        {courses.map((course, index) => (
          <CourseTag
            key={index}
            courseName={course.name}
            color={course.color}
          />
        ))}
      </div>

      <button
        className={favorite ? 'favorite active' : 'favorite'}
        onClick={toggleFavorite}
      >
        {favorite ? '★ Favorited' : '☆ Favorite'}
      </button>

    </div>
  );
}

StudentCard.propTypes = {
  name: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  avatar: PropTypes.string.isRequired,
  gpa: PropTypes.number.isRequired,
  major: PropTypes.string.isRequired,
  credits: PropTypes.number.isRequired,
  courses: PropTypes.array.isRequired,
  onFavoriteChange: PropTypes.func.isRequired,
};

export default StudentCard;