import React from 'react';

function TipCard({ tip }) {
  return (
    <div className="tip-card">
      <h3>{tip.titulo}</h3>
      <p>{tip.descripcion}</p>
      <span className="categoria">{tip.categoria}</span>
      <span className="likes">👍 {tip.likes}</span>
    </div>
  );
}

export default TipCard;
