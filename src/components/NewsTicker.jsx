import React from 'react';
import './NewsTicker.css';

const NewsTicker = () => {
  const newsItems = [
    "DEAL OF THE DAY: GET 1+1 ON TACOS*",
    "20% OFF ON CATERING",
    "COMBOS STARTING @ $12.99"
  ];

  return (
    <div className="news-container">
      <div className="news-scroll-wrapper">
        {/* We render the list twice to create the infinite loop effect */}
        <div className="news-track">
          {newsItems.map((item, index) => (
            <span key={`original-${index}`} className="news-item">
              {item} <span className="news-divider">|</span>
            </span>
          ))}
          {/* Duplicate set */}
          {newsItems.map((item, index) => (
            <span key={`duplicate-${index}`} className="news-item">
              {item} <span className="news-divider">|</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NewsTicker;