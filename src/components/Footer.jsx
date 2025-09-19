import { style } from 'framer-motion/client'
import React from 'react'
import '../style/Footer.css'


function Footer() {
  return (
    <footer id='Footer' className='w-100' style={{ background: "linear-gradient(to right,rgb(134, 237, 32), #07e43e)" }}>
      {/* Top Zigzag */}
      <div className="zigzag-top">
        <svg viewBox="0 0 1440 50" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path
            fill="#ffffff"
            d="
        M0,25 
        Q30,0 60,25 
        T120,25 T180,25 T240,25 T300,25 T360,25 T420,25 
        T480,25 T540,25 T600,25 T660,25 T720,25 T780,25 
        T840,25 T900,25 T960,25 T1020,25 T1080,25 T1140,25 
        T1200,25 T1260,25 T1320,25 T1380,25 T1440,25 
        L1440,0 L0,0 Z"
          />
        </svg>
      </div>
      <div className="row m-0">
        <div className="col-sm-12 col-md-4 d-flex flex-column justify-content-center align-items-center footer p-4">
          <h3 className='fw-bold '>Little Champs Gurukulam<sup>®</sup> </h3>
          <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.510622051469!2d77.55800117460336!3d12.93914421558999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3e20936bd625%3A0xfb5283f0e3aebb1f!2sLITTLE%20CHAMPS%20GURUKULAM!5e0!3m2!1sen!2sin!4v1742805737992!5m2!1sen!2sin" loading="lazy" title="Bangalore Happy Paws" heigh={"80%"} width={"90%"}></iframe>
        </div>
        <div className="col-sm-12 col-md-4 d-flex flex-column justify-content-center align-items-center footer m-0 ">
          <h4>Quick Links</h4>
          <div className="d-flex gap-5 m-2">
            <div>
              <p className="d-flex flex-column gap-2 quick-link" style={{ listStyleType: "none" }}>
                <a href="#Home">Home</a>
                <a href="#Academics">Academics</a>
                <a href="#Gallery">Gallery</a>
              </p>
            </div>
            <div>
              <p className="d-flex flex-column gap-2 quick-link" style={{ listStyleType: "none" }}>
                <a href="#About">About Us</a>
                <a href="#FAQ">FAQ's</a>
                <a href="https://docs.google.com/forms/d/e/1FAIpQLScf6actMecVBa2hly2ztjmOHBaH9VzQ0Ee4c2-11ayaCgCoog/viewform?usp=sharing" target="new">Contact</a>
              </p>
            </div>
          </div>
        </div>
        <div className="col-sm-12 col-md-4 d-flex flex-column justify-content-center align-items-center footer m-0">
          <div className="contact">
            <h3>Contact Us Through</h3>
            <p><a href="mailto:littlechampshanumanthnagar@gmail.com" className="text-dark text-decoration-none"><b>Email:</b> littlechampshanumanthnagar@gmail.com </a></p>
            <p><b>Phone:</b> +91 9986495931</p>
            <p><b>Address:</b>  #673/8, Banashankari 1st stage, 2nd Block,<br/> 5th cross, Bangalore 560050, karnataka </p>
          </div>
        </div>
      </div>
      <div className="m-0">
        <div className="row d-flex justify-content-center footer pt-4 pb-4 ">
          <p className="col-md-6 col-sm-12 m-0 mylink ">Copyright &copy; {new Date().getFullYear()} reserved </p><a className="mylink col-md-6 col-sm-12" href="https://wa.me/+919620944941?text=Hii,%20Can%20i%20get%20more%20info%20about%20Development"> Developed by Keerthi N</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
