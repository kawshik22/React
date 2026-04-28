import React, {
  useContext,
  useEffect,
} from 'react';

import './App.css';

import DashboardHeader
from './components/DashboardHeader';

import StudentCard
from './components/StudentCard';

import SearchBar
from './components/SearchBar';

import SortControls
from './components/SortControls';

import AddStudentForm
from './components/AddStudentForm';

import ThemeProvider
from './context/ThemeContext';

import StudentProvider,
{
  StudentContext,
} from './context/StudentContext';

function DashboardContent() {

  const {
    students,
    query,
    sortType,
  } = useContext(StudentContext);

  let filteredStudents =
    students.filter((student) =>

      student.name
        .toLowerCase()
        .includes(
          query.toLowerCase()
        )

      ||

      student.major
        .toLowerCase()
        .includes(
          query.toLowerCase()
        )
    );

  if (sortType === 'name') {

    filteredStudents.sort((a, b) =>

      a.name.localeCompare(b.name)
    );
  }

  if (sortType === 'gpa') {

    filteredStudents.sort((a, b) =>

      b.gpa - a.gpa
    );
  }

  useEffect(() => {

    document.title =
      `Dashboard - ${filteredStudents.length} Students`;

  }, [filteredStudents]);

  return (

    <div className="app-container">

      <DashboardHeader />

      <SearchBar />

      <SortControls />

      <AddStudentForm />

      <div className="student-grid">

        {filteredStudents.map(
          (student, index) => (

            <StudentCard
              key={index}
              name={student.name}
              id={student.id}
              avatar={student.avatar}
              gpa={student.gpa}
              major={student.major}
              credits={student.credits}
              courses={student.courses}
            />

          )
        )}

      </div>

    </div>
  );
}

function App() {

  return (

    <ThemeProvider>

      <StudentProvider>

        <DashboardContent />

      </StudentProvider>

    </ThemeProvider>
  );
}

export default App;