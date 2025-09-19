import React from 'react';
import '../style/About.css';

// Import images
import aboutLogo from "../assets/aboutlogo.png";
import aboutInner from "../assets/about_inner.png";

function About() {
  return (
    <div className='m-0 row w-100 h-100 d-flex justify-content-center align-items-center' id='About'>
      <div className="spacer spacer_a w-100"></div>
      <div className='w-100 h-25 d-flex align-items-center justify-content-center'>
        <img src={aboutLogo} alt="about heading" className='abt-title' />
      </div>
      <div className='col-md-5 col-xs-12 d-flex justify-content-center align-items-center about-bgimg-container p-2'>
        <div className='about-bgimg d-flex justify-content-center spin-animation p-5 border border-dark'>
          <img src={aboutInner} alt="Text about" className='rounded-circle stop-animation about-inner' />
        </div>
      </div>
      <div className='col-md-7 col-xs-12 d-flex justify-content-center align-items-center p-4'>
        <div className='bg-secondary mb-3 mt-0 shadow-lg p-3'>
          <h3 className='p-1' style={{ color: "white" }}>Why Little Champs?</h3>
          <div className='bg-light about-text'>
            <ul className='abt-txt large'>
              <br />
              <li><b>Little Champs</b> is an inspiring and ultra-modern preschool and play station for your child.</li>
              <li>Quality education at affordable prices.</li>
              <li>Staff of Qualified and trained teachers.</li>
              <li>Hygiene and cleanliness at priority at school.</li>
              <li>Providing safe, stimulating and Eco-friendly Environment.</li>
              <li>Traditional as well as Highly Technical Methods of learning.</li>
              <li>Fun making and Simplified Education process to the pre-schoolers.</li>
              <li>Monthly self-appraisal tests by school with detailed report to the parents.</li>
              <li>Celebration of various Social-Culture and educational activities throughout the year.</li>
              <li>Airy and spacious classrooms of the school make the process comfortable and enjoyable.</li>
              <br />
            </ul>
            <ul className='abt-txt small'>
              <br />
              <li><b>Little Champs</b> is an Inspiring and Modern Preschool with a fun learning environment.</li>
              <li>Affordable Quality Education for preschoolers.</li>
              <li>Qualified & Trained Teachers ensuring effective learning.</li>
              <li>Hygienic & Clean Campus with safety as a priority.</li>
              <li>Safe & Eco-friendly Environment for kids.</li>
              <li>Well-equipped Playground with outdoor toys.</li>
              <li>Fun & Simplified Education for preschoolers.</li>
              <li>Non-toxic Educational Toys for safe play.</li>
              <br />
            </ul>
          </div>
        </div>
      </div>
      <div className="zigzag-about">
        <svg viewBox="0 0 1440 50" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path
            fill="#ffffff"
            d="M0,25 Q30,50 60,25 T120,25 T180,25 T240,25 T300,25 T360,25 T420,25 T480,25 T540,25 T600,25 T660,25 T720,25 T780,25 T840,25 T900,25 T960,25 T1020,25 T1080,25 T1140,25 T1200,25 T1260,25 T1320,25 T1380,25 T1440,25 L1440,50 L0,50 Z"
          />
        </svg>
      </div>
    </div>
  );
}


export default About;
