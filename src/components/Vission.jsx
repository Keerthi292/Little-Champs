import React from 'react';
import '../style/Vission.css';
import vissionImg from '../assets/vission.jpeg';
import missionImg from '../assets/mission.jpg';

function Vission() {
  return (
    <section>
      <div className="row w-100 h-100 p-0 m-0 vission-body">
        <div className="zigzag-vsn">
          <svg viewBox="0 0 1440 50" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path
              fill="#ffffff"
              d="M0,25 Q30,0 60,25 T120,25 T180,25 T240,25 T300,25 T360,25 T420,25 
              T480,25 T540,25 T600,25 T660,25 T720,25 T780,25 T840,25 T900,25 T960,25 
              T1020,25 T1080,25 T1140,25 T1200,25 T1260,25 T1320,25 T1380,25 T1440,25 
              L1440,0 L0,0 Z"
            />
          </svg>
        </div>

        <div className="d-flex align-items-center justify-content-center p-4">
          <h1 className="vsn-title fw-bolder">
            <span>·.★·.·´¯`·.</span>·★ Vision and Mission ★·<span>.·´¯`·.·★.·</span>
          </h1>
        </div>

        <div className="col-md-6 col-xs-12">
          <div className="p-0 fs-5 d-flex row align-items-center justify-content-center">
            <div className="d-flex align-items-center justify-content-center">
              <img src={vissionImg} alt="Vision" className="vsn-img" />
            </div>
            <div className="vsn-body">
              <p>
                Little Champs Gurukulam's vision is to provide a globally recognized,<br /> cutting-edge educational setting that integrates Indian values with modern standards, fostering a playful and stimulating learning environment.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-6 col-xs-12">
          <div className="p-0 fs-5 d-flex row align-items-center justify-content-center">
            <div className="d-flex align-items-center justify-content-center">
              <img src={missionImg} alt="Mission" className="vsn-img" />
            </div>
            <div className="vsn-body">
              <p>
                Their mission is to nurture each child's unique talents, develop creativity, and offer a holistic education that encompasses academics, technology, and state-of-the-art infrastructure.
              </p>
            </div>
          </div>
        </div>

        <div className="zigzag-about">
          <svg viewBox="0 0 1440 50" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path
              fill="#ffffff"
              d="M0,25 Q30,50 60,25 T120,25 T180,25 T240,25 T300,25 T360,25 T420,25 
              T480,25 T540,25 T600,25 T660,25 T720,25 T780,25 T840,25 T900,25 T960,25 
              T1020,25 T1080,25 T1140,25 T1200,25 T1260,25 T1320,25 T1380,25 T1440,25 
              L1440,50 L0,50 Z"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}

export default Vission;
