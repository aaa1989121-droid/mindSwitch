import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import MindLab from './pages/MindLab.jsx';
import Settings from './pages/Settings.jsx';

const isAuthed = () => !!localStorage.getItem('ms_user');

function PrivateRoute({ children }) {
  return isAuthed() ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <div className="appShell">
      <Navbar />
      <div className="pageWrap">
        <Routes>
          <Route path="/" element={<Navigate to="/mindlab" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/mindlab"
            element={
              <PrivateRoute>
                <MindLab />
              </PrivateRoute>
            }
          />

          <Route
            path="/settings"
            element={
              <PrivateRoute>
                <Settings />
              </PrivateRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </div>
  );
}
