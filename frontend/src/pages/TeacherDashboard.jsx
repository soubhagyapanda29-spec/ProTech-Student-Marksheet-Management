
import React, { useEffect, useState } from 'react';
import { Users, BookOpen, ClipboardList } from 'lucide-react';
import api from '../api/client';

export default function TeacherDashboard() {
  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [exams, setExams] = useState([]);
  const [error, setError] = useState('');

  const refresh = async () => {
    try {
      const [a, b, c] = await Promise.all([
        api.get('/students'),
        api.get('/subjects'),
        api.get('/exams')
      ]);

      setStudents(a.data);
      setSubjects(b.data);
      setExams(c.data);
      setError('');
    } catch (e) {
      setError(
        e.response?.data?.message || 'Could not load dashboard'
      );
    }
  };

  useEffect(() => {
    refresh();
  }, []);

  return (
    <>
      <div className="welcome-row">
        <div>
          <span className="eyebrow">FACULTY OVERVIEW</span>
          <h1>Manage academic records <span>✦</span></h1>
          <p className="muted">
            Manage your students, subjects and examinations from one place.
          </p>
        </div>
      </div>

      {error && <div className="alert">{error}</div>}

      <div className="stats">
        <div className="stat-card">
          <div className="stat-icon violet"><Users /></div>
          <span>Total students</span>
          <strong>{students.length}</strong>
          <small className="muted">Registered learners</small>
        </div>

        <div className="stat-card">
          <div className="stat-icon blue"><BookOpen /></div>
          <span>Subjects</span>
          <strong>{subjects.length}</strong>
          <small className="muted">Across semesters</small>
        </div>

        <div className="stat-card">
          <div className="stat-icon green"><ClipboardList /></div>
          <span>Examinations</span>
          <strong>{exams.length}</strong>
          <small className="muted">Created exams</small>
        </div>
      </div>

      <div className="section-head">
        <div>
          <h2>Quick actions</h2>
          <p className="muted">
            Choose a module from the navigation to manage records.
          </p>
        </div>
      </div>

      <div className="quick-grid">
        <a href="/students">
          <Users />
          <b>Manage students</b>
          <span>Add students and view student records</span>
        </a>

        <a href="/subjects">
          <BookOpen />
          <b>Manage subjects</b>
          <span>Configure subject codes and credits</span>
        </a>

        <a href="/exams">
          <ClipboardList />
          <b>Manage examinations</b>
          <span>Create exams and enter marks</span>
        </a>
      </div>

      <div className="section-head">
        <h2>Recent students</h2>
      </div>

      <div className="panel table-scroll">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Roll number</th>
              <th>Email</th>
            </tr>
          </thead>
          <tbody>
            {students.slice(0, 6).map(s => (
              <tr key={s._id}>
                <td>{s.name}</td>
                <td>{s.rollNo}</td>
                <td>{s.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
