import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext.jsx";

export default function Settings() {
  const themeCtx = useContext(ThemeContext);
//
  return (
    <div className="container">
      <h1 className="pageTitle">Settings</h1>
      <p className="muted">Small options to customize the app.</p>
{/*    */}
      <div className="card">
        <div className="cardTitle">Appearance</div>
        <p className="muted">Current mode: <b>{themeCtx?.theme}</b></p>
        <button className="btn" onClick={() => themeCtx?.toggle()}>
          Change mode
        </button>
        <div className="hint">I added this to make the app more comfortable to use.</div>
      </div>
    </div>
  );
}
