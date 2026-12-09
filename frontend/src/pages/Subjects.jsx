
import React, { useEffect, useState } from 'react';
import api from '../api/client';

export default function Subjects() {
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState({
    name: '',
    code: '',
    credits: 3,
    semester: 1
  });
  const [msg, setMsg] = useState('');

  const load = async () => {
    try {
      const response = await api.get('/subjects');
      setRows(response.data);
    } catch (error) {
      setMsg('Unable to load subjects. Please check the backend.');
    }
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async (e) => {
    e.preventDefault();

    try {
      await api.post('/subjects', form);
      setMsg('Subject added successfully!');
      setForm({
        name: '',
        code: '',
        credits: 3,
        semester: 1
      });
      load();
    } catch (error) {
      setMsg(
        error.response?.data?.message || 'Unable to add subject'
      );
    }
  };

  const remove = async (id) => {
    if (window.confirm('Delete this subject?')) {
      try {
        await api.delete(`/subjects/${id}`);
        setMsg('Subject deleted successfully!');
        load();
      } catch (error) {
        setMsg('Unable to delete subject');
      }
    }
  };

  return (
    <>
      <div className="page-title">
        <div>
          <h1>Subjects</h1>
          <p className="muted">
            Configure subject names, codes, credits and semesters.
          </p>
        </div>
      </div>

      <div className="panel form-panel">
        <h3>Add subject</h3>

        <form className="inline-form" onSubmit={submit}>
          <label>
            Subject name
            <input
              required
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
            />
          </label>

          <label>
            Subject code
            <input
              required
              value={form.code}
              onChange={(e) =>
                setForm({
                  ...form,
                  code: e.target.value.toUpperCase()
                })
              }
            />
          </label>

          <label>
            Credits
            <input
              type="number"
              min="1"
              required
              value={form.credits}
              onChange={(e) =>
                setForm({ ...form, credits: Number(e.target.value) })
              }
            />
          </label>

          <label>
            Semester
            <input
              type="number"
              min="1"
              max="8"
              required
              value={form.semester}
              onChange={(e) =>
                setForm({ ...form, semester: Number(e.target.value) })
              }
            />
          </label>

          <button className="primary" type="submit">
            Add subject
          </button>
        </form>

        {msg && <p className="form-msg">{msg}</p>}
      </div>

      <div className="panel table-scroll">
        <table>
          <thead>
            <tr>
              <th>Subject</th>
              <th>Code</th>
              <th>Credits</th>
              <th>Semester</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((s) => (
              <tr key={s._id}>
                <td>{s.name}</td>
                <td>{s.code}</td>
                <td>{s.credits}</td>
                <td>{s.semester}</td>
                <td>
                  <button
                    className="text-danger"
                    onClick={() => remove(s._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {rows.length === 0 && (
              <tr>
                <td colSpan="5">No subjects available.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
