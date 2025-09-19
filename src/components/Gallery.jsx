import '../style/Gallery.css';
import React, { useState } from "react";
import { motion } from "framer-motion";

// Importing images at the top
import galleryLogo from "../assets/gallerylogo3.gif";
import hero1 from "../assets/hero1.jpg";
import hero3 from "../assets/hero3.jpg";
import gal4 from "../assets/gal4.jpg";
import christ2 from "../assets/christ2.jpg";
import christ1 from "../assets/christ1.jpg";
import christ3 from "../assets/christ3.jpg";
import christ5 from "../assets/christ5.jpg";
import gal11 from "../assets/gal11.jpeg";
import gal9 from "../assets/gal9.jpeg";
import gal27 from "../assets/gal27.jpeg";
import gal21 from "../assets/gal21.jpeg";
import gal22 from "../assets/gal22.jpeg";
import gal10 from "../assets/gal10.jpeg";
import gal24 from "../assets/gal24.jpeg";
import gal28 from "../assets/gal28.jpeg";
import gal7 from "../assets/gal7.jpg";
import gal6 from "../assets/gal6.jpg";
import cook4 from "../assets/cook4.jpg";
import cook1 from "../assets/cook1.jpg";
import cook2 from "../assets/cook2.jpg";
import cook5 from "../assets/cook5.jpg";
import gal5 from "../assets/gal5.jpg";
import gal8 from "../assets/gal8.jpg";
import cook3 from "../assets/cook3.jpg";
import gal26 from "../assets/gal26.jpeg";
import gal18 from "../assets/gal18.jpeg";
import gal25 from "../assets/gal25.jpeg";
import gal13 from "../assets/gal13.jpeg";
import gal23 from "../assets/gal23.jpeg";
import gal19 from "../assets/gal19.jpeg";

function Gallery() {
  const [isVisible, setIsVisible] = useState(false);

  const handleGalleryClick = () => {
    setIsVisible(true);
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.3, duration: 0.6, ease: "easeOut" },
    }),
  };

  const categories = {
    "Christmas": {
      images: [hero1, gal4, christ2, christ1, christ3, christ5],
      color: "rgb(117, 9, 115)",
      backgroundColor: "#fff3e0",
      fontSize: "50px"
    },
    "Happiness Fest": {
      images: [hero3, gal11, gal9, gal27, gal21, gal22, gal10, gal24, gal28],
      color: "rgb(117, 9, 115)",
      backgroundColor: "#fff3e0", 
      fontSize: "40px"
    },
    "Cooking Up Memories": {
      images: [gal7, gal6, cook4, cook1, cook2, cook5, gal5, gal8, cook3],
      color: "rgb(117, 9, 115)",
      backgroundColor: "#fff3e0", 
      fontSize: "40px"
    }
  };

  return (
    <section
      id="Gallery"
      className="w-100 d-flex flex-column align-items-center p-0 gallery-section"
      onClick={handleGalleryClick}
    >
      {/* Top Zigzag */}
      <div className="zigzag-top">
        <svg viewBox="0 0 1440 50" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path
            fill="#ffffff"
            d="M0,25 Q30,0 60,25 T120,25 T180,25 T240,25 T300,25 T360,25 T420,25 T480,25 T540,25 T600,25 T660,25 T720,25 T780,25 T840,25 T900,25 T960,25 T1020,25 T1080,25 T1140,25 T1200,25 T1260,25 T1320,25 T1380,25 T1440,25 L1440,0 L0,0 Z"
          />
        </svg>
      </div>

      <div className="spacer w-100"></div>

      <div className="d-flex justify-content-center align-items-center w-100 ">
        <img
          src={galleryLogo}
          alt="Gallery Logo"
          className="Gallery"
        />
      </div>

      <div className="row row-cols-1 row-cols-md-3 g-4 bg-white mt-5 normalgal " style={{ width: "80%" }}>
        {[
          gal26, gal18, gal25, gal13, gal23, gal19
        ].map((image, index) => (
          <div className="col rounded-4" key={index}>
            <motion.div
              className="card mb-4 rounded-4"
              variants={cardVariants}
              initial="hidden"
              animate={isVisible ? "visible" : "visible"}
              custom={index}
            >
              <img
                src={image}
                className="card-img-top rounded-4 galgen"
                alt="Gallery Item"
              />
            </motion.div>
          </div>
        ))}
      </div>

      <div className="container mt-5 categorygal">
  <div
    className="mb-5 p-4 rounded-5"
    style={{
      backgroundColor: categories["Christmas"].backgroundColor,
      color: categories["Christmas"].color,
    }}
  >
    <h3
      className="text-center mb-4 catrgorytxt"
      style={{
        fontWeight: 'bold',
        backgroundColor: 'rgb(16, 202, 16)',
        padding: '10px'
      }}
    >
      Christmas
    </h3>
    <div className="row row-cols-1 row-cols-md-3 g-4">
      {categories["Christmas"].images.map((image, index) => (
        <div className="col" key={index}>
          <motion.div
            className="card mb-4"
            variants={cardVariants}
            initial="hidden"
            animate={isVisible ? "visible" : "visible"}
            custom={index}
          >
            <img
              src={image}
              className="card-img-top rounded-4 galchristmas"
              alt="Christmas Item"
            />
          </motion.div>
        </div>
      ))}
    </div>
  </div>
</div>

<div className="container mt-5 categorygal">
  <div
    className="mb-5 p-4 rounded-5"
    style={{
      backgroundColor: categories["Happiness Fest"].backgroundColor,
      color: categories["Happiness Fest"].color,
    }}
  >
    <h3
      className="text-center mb-4 catrgorytxt"
      style={{
        fontWeight: 'bold',
        backgroundColor: 'rgb(16, 202, 16)',
        padding: '10px'
      }}
    >
      Happiness Fest
    </h3>
    <div className="row row-cols-1 row-cols-md-3 g-4">
      {categories["Happiness Fest"].images.map((image, index) => (
        <div className="col" key={index}>
          <motion.div
            className="card mb-4"
            variants={cardVariants}
            initial="hidden"
            animate={isVisible ? "visible" : "visible"}
            custom={index}
          >
            <img
              src={image}
              className="card-img-top rounded-4 galfest"
              alt="Happiness Fest Item"
            />
          </motion.div>
        </div>
      ))}
    </div>
  </div>
</div>

<div className="container mt-5 categorygal">
  <div
    className="mb-5 p-4 rounded-5"
    style={{
      backgroundColor: categories["Cooking Up Memories"].backgroundColor,
      color: categories["Cooking Up Memories"].color,
    }}
  >
    <h3
      className="text-center mb-4 catrgorytxt"
      style={{
        fontWeight: 'bold',
        backgroundColor: 'rgb(16, 202, 16)',
        padding: '10px'
      }}
    >
      Cooking Up Memories
    </h3>
    <div className="row row-cols-1 row-cols-md-3 g-4">
      {categories["Cooking Up Memories"].images.map((image, index) => (
        <div className="col" key={index}>
          <motion.div
            className="card mb-4"
            variants={cardVariants}
            initial="hidden"
            animate={isVisible ? "visible" : "visible"}
            custom={index}
          >
            <img
              src={image}
              className="card-img-top rounded-4 galMemories"
              alt="Cooking Up Memories Item"
            />
          </motion.div>
        </div>
      ))}
    </div>
  </div>
</div>


      {/* Bottom Zigzag */}
      <div className="zigzag-bottom">
        <svg viewBox="0 0 1440 50" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path
            fill="#ffffff"
            d="M0,25 Q30,50 60,25 T120,25 T180,25 T240,25 T300,25 T360,25 T420,25 T480,25 T540,25 T600,25 T660,25 T720,25 T780,25 T840,25 T900,25 T960,25 T1020,25 T1080,25 T1140,25 T1200,25 T1260,25 T1320,25 T1380,25 T1440,25 L1440,50 L0,50 Z"
          />
        </svg>
      </div>
    </section>
  );
}

export default Gallery;
