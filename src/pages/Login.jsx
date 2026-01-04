import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getRegisteredUsers, setCurrentUser } from '../services/storage.js';

export default function Login() {
  const nav = useNavigate();
  const emailRef = useRef(null);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    emailRef.current?.focus();
  }, []);

  const validate = () => {
    const e = {};
    if (!email.trim()) e.email = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(email)) e.email = 'Email format looks wrong';

    if (!password) e.password = 'Password is required';
    else if (password.length < 6) e.password = 'Min 6 characters';

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;

    const registered = getRegisteredUsers();
    const found = registered.find((u) => u.email === email.trim() && u.password === password);

    if (!found) {
      setErrors({ general: 'Wrong email or password. Try again.' });
      return;
    }

    setCurrentUser({ name: found.name, email: found.email });
    nav('/mindlab');
  };

  return (
    <div className="authWrap">
      <div className="authCard">
        <h1>Login</h1>
        <p className="muted">Welcome back ✨</p>

        {errors.general ? <div className="alert">{errors.general}</div> : null}

        <form onSubmit={onSubmit}>
          <div className="field">
            <div className="label">Email</div>
            <input
              ref={emailRef}
              type="email"
              className={`input ${errors.email ? 'error' : ''}`}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
            {errors.email ? <div className="errorText">{errors.email}</div> : null}
          </div>

          <div className="field">
            <div className="label">Password</div>
            <input
              type="password"
              className={`input ${errors.password ? 'error' : ''}`}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••"
            />
            {errors.password ? <div className="errorText">{errors.password}</div> : null}
          </div>

          <button className="btn primary full" type="submit">Login</button>
        </form>

        <div className="authFooter">
          <span className="muted">No account?</span> <Link to="/register">Register</Link>
        </div>
      </div>
    </div>
  );
}
