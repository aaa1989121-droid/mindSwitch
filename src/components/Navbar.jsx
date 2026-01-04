import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { getCurrentUser, logout } from '../services/storage.js';

export default function Navbar() {
  const loc = useLocation();
  const nav = useNavigate();
  const user = getCurrentUser();

  if (loc.pathname === '/login' || loc.pathname === '/register') return null;

  const onLogout = () => {
    logout();
    nav('/login');
  };

  return (
    <div className="nav">
      <div className="navLeft">
        <div className="brand">MindSwitch</div>
        <Link className="navLink" to="/mindlab">MindLab</Link>
        <Link className="navLink" to="/settings">Settings</Link>
      </div>

      <div className="navRight">
        <span className="chip">{user?.name || 'User'}</span>
        <button className="btn small" onClick={onLogout}>Logout</button>
      </div>
    </div>
  );
}
