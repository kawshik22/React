import React from 'react';
import DashboardHeader from './components/DashboardHeader';
import StudentCard from './components/StudentCard';
import StatBadge from './components/StatBadge';
import './App.css';

function App() {

  const students = [
    {
      name: 'Istiak Ahmed',
      id: '22-48998-3',
      avatar: 'https://i.pravatar.cc/150?img=1',
      gpa: 3.9,
      major: 'Computational Theory',
      credits: 148,
      courses: [
        { name: 'React', color: '#3498db' },
        { name: 'DBMS', color: '#2ecc71' },
      ],
    },

    {
      name: 'Sarah Khan',
      id: '22-49554-3',
      avatar: 'https://i.pravatar.cc/150?img=5',
      gpa: 3.5,
      major: 'Software Engineering',
      credits: 100,
      courses: [
        { name: 'AI', color: '#9b59b6' },
        { name: 'Networking', color: '#e67e22' },
      ],
    },

    {
      name: 'Firoz Nayer Nur',
      id: '23-50227-1',
      avatar: 'https://i.pravatar.cc/150?img=7',
      gpa: 3.8,
      major: 'Information Systems',
      credits: 88,
      courses: [
        { name: 'Cyber Security', color: '#e74c3c' },
        { name: 'Cloud', color: '#1abc9c' },
      ],
    },

    {
      name: 'Sakib Ahmed',
      id: '22-49900-3',
      avatar: 'https://i.pravatar.cc/150?img=9',
      gpa: 3.1,
      major: 'Data Science',
      credits: 110,
      courses: [
        { name: 'Python', color: '#f1c40f' },
        { name: 'Machine Learning', color: '#34495e' },
      ],
    },
  ];

  return (
    <div className="app-container">

      <DashboardHeader
        title="Student Dashboard"
        tagline="Manage student profiles and courses"
      />

      <div className="dashboard-stats">
        <StatBadge label="Total Students" value={4} />
        <StatBadge label="Active Courses" value={8} />
      </div>

      <div className="student-grid">
        {students.map((student, index) => (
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
        ))}
      </div>

    </div>
  );
}

export default App;