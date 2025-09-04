import React from 'react';

const Card = ({ title, description, poster, onClick }) => {
  return (
    <div className="card" onClick={onClick}>
      <img src={poster} alt={title} />
      <div className="card-content">
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </div>
  );
};

export default Card;
