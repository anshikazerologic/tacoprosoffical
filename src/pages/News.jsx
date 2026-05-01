
import './CookingSection.css';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import React, { useState, useEffect } from 'react';

const News = () => {

  useEffect(() => {
    // Signal to the prerenderer that the Menu page is fully loaded
    const timer = setTimeout(() => {
      console.log("Menu SEO Tags injected - Dispatching render-event");
      document.dispatchEvent(new Event('render-event'));
    }, 2000);

    return () => clearTimeout(timer);
  }, []);


  const cards = [
    {
      title: "Here are three sections following the same structure and tone, tailored for a tacos restaurant ",
      date: "13th – 15th March",
      link: "/blog",
      description: `Taco Trends Guide | What’s Hot Right Now
Discover the latest taco trends—from birria tacos and quesabirria to plant-based innovations and global fusion flavors redefining the taco scene.`,
      image: "b1.png" // Yellow placeholder
    },
    {
      title: "Taco Pairing Guide | Sips & Sides",
      date: "13th – 15th March",
      link: "/blog",
      description: `Explore perfect pairings for your tacos, including margaritas, aguas frescas, street-style corn, and house-made salsas that elevate every bite.
`,
      image: "b1.jpg" // Yellow placeholder
    },
    {
      title: "Taco Craft Guide | From Grill to Plate",
      date: "13th – 15th March",
      link: "/blog",
      description: "Get an inside look at how your favorite tacos come together—fresh tortillas, bold marinades, slow-cooked fillings, and the art of layering flavor.",
      image: "b3.jpg" // Replace with actual interior image
    },



  ];

  return (

    <>

      <Helmet>
        <title>Discover The Latest News & Food Trends | Indian Food Near Me
        </title>
        <meta
          name="description"
          content="Stay Updated With The Latest News & Trends Of Our Blogs On Indian Street Food | Indian Restaurant Near Me | Indian Food Near Me | Indian Street Food Near Me | Indian Egg Restaurant Near Me | Indian Restaurant In Edison"
        />
      </Helmet>




      <section className="cx-container">
        <header className="cx-header">
          <h1 className="cx-main-title">
            Just One Story More
          </h1>
          <p className="cx-subtitle">Lights. Camera. Masala full of backstories behind what you eat</p>
        </header>

        <div className='tab-spacing'>
          <div className="cx-grid">
            {cards.map((card, index) => (
              <div key={index} className="cx-card">
                <div className="cx-image-wrapper">
                  {card.image ? (
                    <img src={card.image} alt={card.title} className="cx-image" />
                  ) : (
                    <div className="cx-placeholder"></div>
                  )}
                </div>
                <div className="cx-content">
                  <h2 className="cx-card-title">{card.title}</h2>
                  <p className="cx-description">
                    {card.description.length > 110
                      ? `${card.description.substring(0, 110)}...`
                      : card.description}
                  </p>
                  <Link to={card.link} className="cx-link">FIND OUT MORE</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>


  );
};

export default News;