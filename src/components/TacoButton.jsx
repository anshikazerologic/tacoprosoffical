import React from 'react';
import './TacoButton.css';

const TacoButton = ({ 
  styleType = 1, 
  text = "VIEW MENU", 
  link = "#", 
  width = "100%",   // default now responsive
  height = "60px",
  fontSize = "1.2rem",
  textColor
}) => {
  
  const containerStyle = {
    width,
    height
  };

  const topStyle = {
    width: '100%',
    height: '100%',
    fontSize,
    color: textColor
  };

  const handleClick = () => {
    if (link.startsWith('http')) {
      window.open(link, '_blank');
    } else {
      window.location.href = link;
    }
  };

  return (
    <button 
      className={`taco-btn-container taco-btn-style-${styleType}`} 
      style={containerStyle}
      onClick={handleClick}
    >
      <div className="taco-btn-shadow"></div>
      <div className="taco-btn-top" style={topStyle}>
        {text}
      </div>
    </button>
  );
};

export default TacoButton;
