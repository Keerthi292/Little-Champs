import React from 'react';
import '../style/Academics.css';

// Import images
import academicImage from "../assets/academic.png";
import program1 from "../assets/program1.webp";
import program2 from "../assets/program2.webp";
import program4 from "../assets/program4.png";
import program9 from "../assets/program9.jpg";
import program7 from "../assets/program7.png";

function Programs() {
  return (
    <section id='Academics' className='d-flex flex-column container-fluid justify-content-center w-100 pb-5 m-0 p-0'>
      <div className='d-flex justify-content-center align-items-center w-100'>
        <img src={academicImage} className='Academics' alt="little champ academics" />
      </div>

      <div id="prgsec" className="w-100 m-0 p-0">
        <div id="prgsec1" className="w-100 m-0 p-0">

          <div className="flip-card">
            <div className="flip-card-inner card w-100">
              <div className="flip-card-front card">
                <img src={program1} className="card-img-top h-100 position-relative" alt="Toddler" />
                <div className="card-body position-absolute">
                  <h5 className="card-title bg-success"> </h5>
                  <p className="card-text bg-danger"></p>
                </div>
              </div>
              <div className="flip-card-back card bg-warning">
                <div>
                  <h1>Toddler</h1>
                  <h5><b>1.6 years and above</b></h5>
                </div>
              </div>
            </div>
          </div>

          <div className="flip-card">
            <div className="flip-card-inner card w-100">
              <div className="flip-card-front card">
                <img src={program2} className="card-img-top h-100 position-relative" alt="Play Group" />
                <div className="card-body position-absolute">
                  <h5 className="card-title"> </h5>
                  <p className="card-text"> </p>
                </div>
              </div>
              <div className="flip-card-back card bg-info">
                <div>
                  <h1>Play Group</h1>
                  <h5><b>2 years to 3 years</b></h5>
                </div>
              </div>
            </div>
          </div>

          <div className="flip-card">
            <div className="flip-card-inner card w-100">
              <div className="flip-card-front card">
                <img src={program4} className="card-img-top h-100 position-relative" alt="Nursery" />
                <div className="card-body position-absolute">
                  <h5 className="card-title"> </h5>
                  <p className="card-text"> </p>
                </div>
              </div>
              <div className="flip-card-back card bg-warning">
                <div>
                  <h1>Nursery</h1>
                  <h5><b>3 years to 4 years</b></h5>
                </div>
              </div>
            </div>
          </div>

        </div>

        <div id="prgsec2" className="w-100 m-0 p-0">

          <div className="flip-card">
            <div className="flip-card-inner card w-100">
              <div className="flip-card-front card">
                <img src={program9} className="card-img-top h-100 position-relative" alt="LC Junior" />
                <div className="card-body position-absolute">
                  <h5 className="card-title"></h5>
                  <p className="card-text"></p>
                </div>
              </div>
              <div className="flip-card-back card bg-warning">
                <div>
                  <h1>LC Junior</h1>
                  <h5><b>4 years to 5 years</b></h5>
                </div>
              </div>
            </div>
          </div>

          <div className="flip-card">
            <div className="flip-card-inner card w-100">
              <div className="flip-card-front card">
                <img src={program7} className="card-img-top h-100 position-relative" alt="LC Senior" />
                <div className="card-body position-absolute">
                  <h5 className="card-title"></h5>
                  <p className="card-text"></p>
                </div>
              </div>
              <div className="flip-card-back card bg-warning">
                <div>
                  <h1>LC Senior</h1>
                  <h5><b>5 years to 6 years</b></h5>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}

export default Programs;
