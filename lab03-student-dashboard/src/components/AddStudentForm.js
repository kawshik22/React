import React, {
  useState,
  useContext,
  useEffect,
} from 'react';

import { StudentContext }
from '../context/StudentContext';

function AddStudentForm() {

  const { students, addStudent } =
    useContext(StudentContext);

  const [formData, setFormData] =
    useState({
      name: '',
      id: '',
      major: '',
      gpa: '',
      courses: '',
    });

  const [errors, setErrors] =
    useState({});

  const [success, setSuccess] =
    useState('');

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {

    let newErrors = {};

    if (!formData.name.trim()) {

      newErrors.name =
        'Name is required';
    }

    if (!formData.id.match(/^[0-9]+$/)) {

      newErrors.id =
        'ID must be numeric';
    }

    if (
      students.some(
        (student) =>
          student.id === formData.id
      )
    ) {

      newErrors.id =
        'ID already exists';
    }

    if (
      formData.gpa < 0 ||
      formData.gpa > 4
    ) {

      newErrors.gpa =
        'GPA must be between 0 and 4';
    }

    if (!formData.major.trim()) {

      newErrors.major =
        'Major is required';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    const validationErrors =
      validate();

    if (
      Object.keys(validationErrors)
        .length > 0
    ) {

      setErrors(validationErrors);

      return;
    }

    addStudent({
      ...formData,
      avatar:
        'https://i.pravatar.cc/150',
      credits: 0,
      courses:
        formData.courses
          .split(',')
          .map((course) => ({
            name: course.trim(),
            color: '#3498db',
          })),
    });

    setFormData({
      name: '',
      id: '',
      major: '',
      gpa: '',
      courses: '',
    });

    setErrors({});

    setSuccess(
      'Student Added Successfully!'
    );
  };

  useEffect(() => {

    if (success) {

      const timer = setTimeout(() => {

        setSuccess('');

      }, 3000);

      return () => clearTimeout(timer);
    }

  }, [success]);

  return (

    <form
      className="student-form"
      onSubmit={handleSubmit}
    >

      <input
        type="text"
        name="name"
        placeholder="Full Name"
        value={formData.name}
        onChange={handleChange}
      />

      {errors.name &&
        <p className="error">
          {errors.name}
        </p>}

      <input
        type="text"
        name="id"
        placeholder="Student ID"
        value={formData.id}
        onChange={handleChange}
      />

      {errors.id &&
        <p className="error">
          {errors.id}
        </p>}

      <input
        type="text"
        name="major"
        placeholder="Major"
        value={formData.major}
        onChange={handleChange}
      />

      {errors.major &&
        <p className="error">
          {errors.major}
        </p>}

      <input
        type="number"
        step="0.1"
        name="gpa"
        placeholder="GPA"
        value={formData.gpa}
        onChange={handleChange}
      />

      {errors.gpa &&
        <p className="error">
          {errors.gpa}
        </p>}

      <input
        type="text"
        name="courses"
        placeholder="Courses"
        value={formData.courses}
        onChange={handleChange}
      />

      <button type="submit">
        Add Student
      </button>

      {success &&
        <p className="success">
          {success}
        </p>}

    </form>
  );
}

export default AddStudentForm;