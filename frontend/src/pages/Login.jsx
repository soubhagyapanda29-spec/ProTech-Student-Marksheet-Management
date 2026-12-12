
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  GraduationCap,
  ArrowRight,
  ShieldCheck,
  BookOpen,
  Download
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('teacher@protech.demo');
  const [password, setPassword] = useState('Babul@2004');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const { login } = useAuth();
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');

    try {
      const u = await login(email, password);
      nav(u.role === 'teacher' ? '/students' : '/');
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to sign in. Check API and database.'
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="login-wrap">
      <div className="login-art">
        <div className="brand light">
          <span className="brand-icon"><GraduationCap /></span>
          <span>
            ProTech
            <small>ACADEMIC PORTAL</small>
          </span>
        </div>

        <div className="art-copy">
          <span className="pill">SMART ACADEMIC RECORDS</span>
          <h1>Your progress.<br /><em>Made visible.</em></h1>
          <p>
            A smarter way to manage academic performance,
            marksheets and results — all in one place.
          </p>
          <div className="art-foot">
            <ShieldCheck size={17} />
            Secure role-based access
          </div>
        </div>

        <div className="orb orb-one" />
        <div className="orb orb-two" />
      </div>

      <div className="login-panel">
        <form className="login-card" onSubmit={submit}>
          <span className="eyebrow">WELCOME BACK</span>
          <h2>Sign in to ProTech</h2>
          <p className="muted">
            Enter your account details to continue.
          </p>

          {error && <div className="alert">{error}</div>}

          <label>Email address</label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            placeholder="you@college.edu"
          />

          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            placeholder="Enter password"
          />

          <button className="primary full" disabled={busy}>
            {busy ? 'Signing in…' : 'Sign in'}
            <ArrowRight size={17} />
          </button>

          <div className="demo-box">
            <b>Demo accounts</b>
            <span>Student: student@protech.demo / Student@123</span>
            <span>Teacher: teacher@protech.demo / Teacher@123</span>
          </div>

          {/* Swagger Documentation Links */}
          <div className="docs-section">
            <p>Developer Resources</p>

            <a
              href="href="https://protech-student-marksheet-management.onrender.com/api-docs""
              target="_blank"
              rel="noopener noreferrer"
              className="docs-link"
            >
              <BookOpen size={17} />
              View API Documentation
            </a>

            <a
              href="https://protech-student-marksheet-management.onrender.com/api-docs/download"
              className="docs-link"
            >
              <Download size={17} />
              Download API Documentation
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
