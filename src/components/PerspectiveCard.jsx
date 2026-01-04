import React from 'react';

export default function PerspectiveCard({ title, text }) {
  return (
    <div className="card">
      <div className="cardTitle">{title}</div>
      <div className="cardText">{text}</div>
    </div>
  );
}
