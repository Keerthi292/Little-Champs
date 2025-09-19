import React from 'react';
import '../style/Message.css';
import speakerImg from '../assets/speaker.jpg';

function Message() {
  return (
    <section>
      <div className='w-100 row p-0 mt-4 h-100 msg-body'>
        <div className='col-xs-12 d-flex align-items-center justify-content-center'>
          <h1 className='fw-bolder msg-title'>
            <span>·.★·.·´¯`·.</span>·★ Principal's Message ★·<span>.·´¯`·.·★.·</span>
          </h1>
        </div>
        <div className='col-md-5 col-xs-12 d-flex align-items-center justify-content-center m-0 p-0 h-100'>
          <div className='w-100 h-100 d-flex align-items-center justify-content-center p-2'>
            <img src={speakerImg} alt="Little Champ's Principal Pic" className='principal-pic' />
          </div>
        </div>
        <div className='col-md-7 col-xs-12 d-flex align-items-center justify-content-center m-0 p-0 h-100'>
          <div className='msg-content'>
            <div className='message p-2 shadow-lg w-100'>
              <p>
                "Welcome to our preschool! It is my sincere pleasure to introduce you to a learning environment where children thrive, explore, and grow into confident, curious individuals.
                At Little Champs Gurukulam, we believe in nurturing young minds through play-based learning, fostering a love of learning, and encouraging social and emotional development.
              </p>
              <p>
                We are committed to creating a safe, stimulating, and supportive space where every child feels valued and respected.
                Our dedicated teachers are passionate about igniting a child's natural curiosity and helping them develop the skills they need to succeed in their academic journey and beyond.
              </p>
              <p>
                We also believe that a strong partnership between home and school is crucial to a child's holistic development.
                We encourage parents to actively participate in their child's education, to be involved in school events, and to communicate openly with our staff. We are always here to support you in every way we can.
              </p>
              <p>
                We are excited to embark on this journey with you and your child. Together, we can create a bright future filled with learning, laughter, and love."
              </p>
              <p>
                What makes us different? Our facilities include hygienic environment, safe playground, and 24/7 CCTV monitoring that comes with excellent security provision, well trained nannies, certified and trusted teachers with supportive skills, special educators and a lot more.
                Your kids deserve the best foundation, let's help them develop their full potential with confidence in a supportive environment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Message;
