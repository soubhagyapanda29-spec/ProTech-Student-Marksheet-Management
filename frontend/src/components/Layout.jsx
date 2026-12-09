
import React from 'react';
import {
  NavLink,
  Outlet,
  useNavigate
} from 'react-router-dom';

import {
  GraduationCap,
  LayoutDashboard,
  Users,
  BookOpen,
  ClipboardList,
  LogOut,
  FileText
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';

export default function Layout() {
  const { user, logout } = useAuth();
  const nav = useNavigate();

  const links =
    user.role === 'teacher'
      ? [
          ['/', 'Overview', LayoutDashboard],
          ['/students', 'Students', Users],
          ['/subjects', 'Subjects', BookOpen],
          ['/exams', 'Examinations', ClipboardList]
        ]
      : [
          ['/', 'My marksheet', FileText]
        ];

  return (
    <div className="app-shell">

      <aside className="sidebar">

        <div className="brand">
          <span className="brand-icon">
            <GraduationCap />
          </span>

          <span>
            ProTech
            <small>ACADEMIC PORTAL</small>
          </span>
        </div>

        <div className="side-label">
          WORKSPACE
        </div>

        <nav>
          {links.map(([to, label, Icon]) => (
            <NavLink key={to} to={to} end>
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="side-bottom">

          <div className="user-chip">
            <div className="avatar">
              {user.name?.[0]}
            </div>

            <div>
              <b>{user.name}</b>
              <small>{user.role}</small>
            </div>
          </div>

          <button
            className="logout"
            onClick={() => {
              logout();
              nav('/login');
            }}
          >
            <LogOut size={17} />
            Sign out
          </button>

        </div>

      </aside>

      <main className="main">

        <header className="topbar">

          <div>
            <span className="eyebrow">
              STUDENT MARKSHEET MANAGEMENT
            </span>

            <h2>
              {user.role === 'teacher'
                ? 'Faculty workspace'
                : 'Student workspace'}
            </h2>
          </div>

          <div className="top-user">
            {user.name}

            <span className="avatar small">
              {user.name?.[0]}
            </span>
          </div>

        </header>

        <section className="page">
          <Outlet />
        </section>

      </main>

    </div>
  );
}
