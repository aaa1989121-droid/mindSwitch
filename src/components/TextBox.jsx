import React from 'react';

export default function TextBox({ label, value, onChange, placeholder, rows = 4 }) {
  return (
    <div className="field">
      {label ? <div className="label">{label}</div> : null}
      <textarea
        className="textarea"
        value={value}

      
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
      />
    </div>
  );
}
