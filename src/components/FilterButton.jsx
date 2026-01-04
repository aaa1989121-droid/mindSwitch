import React from 'react';

export default function FilterButton({ active, children, onClick }) {
  return (
    <button
      className={`pill ${active ? 'active' : ''}`}
      type="button"
      onClick={onClick}
    >
      {children}
    </button>
  );
}
