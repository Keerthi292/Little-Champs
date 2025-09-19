import React from 'react';
// Importing images
import hero4 from "../assets/hero4.jpg";
import welcome from "../assets/welcome.jpg";
import herosec2 from "../assets/herosec2.png";
import herosec1 from "../assets/herosec1.jpg";
import herosec3 from "../assets/herosec3.avif";
import gal17 from "../assets/gal17.jpg";

function Hero() {
  return (
    <section id='herosec' className=' bg-dark'>
      <div className='d-flex flex-column align-items-center position-relative p-0 w-100 overflow-hidden gap-1' id='Home'>
        <div className="spacer w-100"></div>
        <div id="carouselExampleCaptions" className="carousel slide h-100 w-100 hero" data-bs-ride="carousel">
          <div className="carousel-indicators">
            <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
            <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="1" aria-label="Slide 2"></button>
            <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="2" aria-label="Slide 3"></button>
            <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="3" aria-label="Slide 4"></button>
          </div>
          <div className="carousel-inner h-100 w-100">
            <div className="carousel-item active h-100 w-100">
              <img src={hero4} className="d-block w-100 himg" alt="..." />
              <div className="content flex-column align-items-center position-absolute top-0 mb-0">
                <div className="bg-light body flex-column align-items-start mt-5" style={{ width: "860px", height: "200px", opacity: "0.9", borderRadius: "50px" }}>
                  <img src={welcome} className='w-100 h-100 p-3' alt="" />
                </div>
                <div className="tail d-flex flex-column align-items-center fs-4 fw-bold"></div>
              </div>
            </div>
            <div className="carousel-item h-100 w-100">
              <img src={herosec2} className="d-block w-100 himg" alt="..." />
              <div className="content1 rounded flex-column align-items-center position-absolute top-0 mb-3">
                <div className="body bg-dark flex-column align-items-start fs-1 fw-bolder mt-2 rounded p-1 hero-lg" style={{ width: "395px" }}>About Little Champs</div>
                <div className="flex-column align-items-center w-100 h-50 mt-4 fs-5 fw-bold hero-lg">
                  Our school LITTLE CHAMPS provides an inspiring and ultra-modern preschool and play station for your child. <br />
                  Your child gets international quality of education with Gurukul values amid a joyous ambience.
                </div>
              </div>
            </div>
            <div className="carousel-item h-100 w-100">
              <img src={herosec1} className="d-block w-100 himg" alt="..." />
              <div className="content1 flex-column align-items-center position-absolute h-50 top-0 mb-3">
                <div className="body bg-dark flex-column align-items-center fs-1 fw-bolder mt-1 rounded hero-lg" style={{ width: "295px" }}>Do you know??</div>
                <div className="tail text-dark w-100 h-50 mt-2 fs-5 fw-bolder hero-lg">
                  Your 4 year old child can..... <br />
                  * Read like yourself. <br />
                  * Understand 10 or more languages. <br />
                  * Do binary functions in Maths. <br />
                  * Operates computers. <br />
                  * Play the piano, violin, harmonium or other instruments.
                </div>
              </div>
            </div>
            <div className="carousel-item h-100 w-100">
              <img src={herosec3} className="d-block w-100 himg" alt="..." />
              <div className="content1 flex-column align-items-center position-absolute h-75 top-0 mb-3">
                <div className="body bg-dark flex-column align-items-center fs-1 fw-bolder mt-4 rounded p-1 hero-lg" style={{ width: "210px" }}>Resolution</div>
                <div className="tail flex-column align-items-center w-100 h-50 mt-3 fs-5 fw-bolder hero-lg">
                  Our pledge is to design and construct our building so as to address climate change issues to a larger and the same is built to ensure enhanced daylight and ventilation etc. for providing an ideal environment for child development.
                </div>
              </div>
            </div>
          </div>
          <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev" style={{ zIndex: "1" }}>
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
        <div className="info p-4 container d-flex align-items-center justify-content-center d-block d-lg-none d-md-none" style={{background:' rgb(242,236,242)', background: 'linear-gradient(180deg,rgba(16,192,188,1) 50%, rgb(203, 132, 211) 100%)'}}>
          <div className='littlechamp shadow-md d-flex flex-column align-items-center justify-content-center'>
            <img src={gal17} className=' ' style={{width:"150px",borderRadius:"20px"}} alt="" />
            <h2> Welcome To</h2>
            <div>
              <h2><b>Little Champs Gurukulam</b></h2>
            </div>
            <p className='text-danger'><i><b>A School with a Difference.</b></i></p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
