import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getRegisteredUsers, saveRegisteredUsers } from '../services/storage.js';

export default function Register() {
  const nav = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [err, setErr] = useState('');

  const onSubmit = (e) => {
    e.preventDefault();
    setErr('');

    if (!name.trim() || !email.trim() || !password) {
      setErr('Please fill all fields');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setErr('Email format is not correct');
      return;
    }
    if (password.length < 6) {
      setErr('Password must be at least 6 characters');
      return;
    }

    const users = getRegisteredUsers();
    if (users.some(u => u.email === email.trim())) {
      setErr('This email is already registered');
      return;
    }

    users.push({
      id: Date.now(),
      name: name.trim(),
      email: email.trim(),
      password
    });

    saveRegisteredUsers(users);
    nav('/login');
  };

  return (
    <div className="authWrap">
      <div className="authCard">
        <h1>Create account</h1>
        <p className="muted">Simple student project register page</p>

        {err ? <div className="alert">{err}</div> : null}

        <form onSubmit={onSubmit}>
          <div className="field">
            <div className="label">Name</div>
            <input className="input" value={name} onChange={(e) => setName(e.target.value)} />
          </div>

          <div className="field">
            <div className="label">Email</div>
            <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>

          <div className="field">
            <div className="label">Password</div>
            <input type="password" className="input" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>

          <button className="btn primary full" type="submit">Create</button>
        </form>

        <div className="authFooter">
          <span className="muted">Already have an account?</span> <Link to="/login">Login</Link>
        </div>
      </div>
    </div>
  );
}
