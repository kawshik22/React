import React, {
  useState,
  useContext,
} from 'react';

import CourseTag
from './CourseTag';

import StatBadge
from './StatBadge';

import { StudentContext }
from '../context/StudentContext';

function StudentCard({
  name,
  id,
  avatar,
  gpa,
  major,
  credits,
  courses,
}) {

  const [favorite, setFavorite] =
    useState(false);

  const {
    favoriteCount,
    setFavoriteCount,
    removeStudent,
  } = useContext(StudentContext);

  const toggleFavorite = () => {

    if (favorite) {

      setFavoriteCount(
        favoriteCount - 1
      );

    } else {

      setFavoriteCount(
        favoriteCount + 1
      );
    }

    setFavorite(!favorite);
  };

  return (

    <div className="student-card">

      <img
        src={avatar}
        alt={name}
        className="avatar"
      />

      <h2>{name}</h2>

      <p>ID: {id}</p>

      <p>Major: {major}</p>

      <div className="stats-container">

        <StatBadge
          label="GPA"
          value={gpa}
        />

        <StatBadge
          label="Credits"
          value={credits}
        />

      </div>

      <div className="course-container">

        {courses.map(
          (course, index) => (

            <CourseTag
              key={index}
              courseName={course.name}
              color={course.color}
            />

          )
        )}

      </div>

      <button
        className={
          favorite
            ? 'favorite active'
            : 'favorite'
        }

        onClick={toggleFavorite}
      >

        {favorite
          ? '★ Favorite'
          : '☆ Favorite'}

      </button>

      <button
        onClick={() =>
          removeStudent(id)
        }
      >
        Remove Student
      </button>

    </div>
  );
}

export default StudentCard;