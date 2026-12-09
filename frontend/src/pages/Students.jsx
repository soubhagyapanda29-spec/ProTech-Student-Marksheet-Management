
import React, { useEffect, useState } from 'react';
import api from '../api/client';

export default function Students() {
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: 'Student@123',
    rollNo: ''
  });
  const [msg, setMsg] = useState('');

  const load = () => {
    api.get('/students')
      .then(r => setRows(r.data))
      .catch(e => {
        setMsg(e.response?.data?.message || 'Unable to load students');
      });
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async e => {
    e.preventDefault();

    try {
      await api.post('/students', form);

      setMsg('Student created successfully');

      setForm({
        name: '',
        email: '',
        password: 'Student@123',
        rollNo: ''
      });

      load();
    } catch (e) {
      setMsg(
        e.response?.data?.message || 'Unable to create student'
      );
    }
  };

  const remove = async id => {
    if (window.confirm('Delete this student?')) {
      try {
        await api.delete(`/students/${id}`);
        load();
      } catch (e) {
        setMsg(
          e.response?.data?.message || 'Unable to delete student'
        );
      }
    }
  };

  return (
    <>
      <div className="page-title">
        <div>
          <h1>Students</h1>
          <p className="muted">
            Create and maintain student accounts.
          </p>
        </div>
      </div>

      <div className="panel form-panel">
        <h3>Add a student</h3>

        <form className="inline-form" onSubmit={submit}>
          {[
            ['name', 'Full name'],
            ['email', 'Email'],
            ['rollNo', 'Roll number'],
            ['password', 'Temporary password']
          ].map(([k, l]) => (
            <label key={k}>
              {l}

              <input
                required
                type={
                  k === 'email'
                    ? 'email'
                    : k === 'password'
                    ? 'password'
                    : 'text'
                }
                value={form[k]}
                onChange={e =>
                  setForm({
                    ...form,
                    [k]: e.target.value
                  })
                }
              />
            </label>
          ))}

          <button className="primary">
            Add student
          </button>
        </form>

        {msg && <p className="form-msg">{msg}</p>}
      </div>

      <div className="panel table-scroll">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Roll number</th>
              <th>Email</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {rows.map(s => (
              <tr key={s._id}>
                <td>{s.name}</td>
                <td>{s.rollNo}</td>
                <td>{s.email}</td>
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
          </tbody>
        </table>
      </div>
    </>
  );
}
