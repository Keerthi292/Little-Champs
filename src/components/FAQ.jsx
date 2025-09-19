import React from "react";
import Accordion from 'react-bootstrap/Accordion';
import '../style/FAQ.css';

// Import image
import faqImage from "../assets/faq.png";

const FAQ = () => {
  return (
    <div id="FAQ">
      <div className="spacer w-100"></div>
      <div className="faq-container">

        <div className="d-flex align-items-center justify-content-center w-100">
          <img src={faqImage} className="w-50" alt="FAQ" />
        </div>

        <Accordion >
          <Accordion.Item eventKey="0" className="accordion-item">
            <Accordion.Header>What are the programs offered by Little Champs Gurukulam?</Accordion.Header>
            <Accordion.Body>
              Little Champs Gurukulam offers following programs: <br />
              Toddlers – Preschool program for age 1 – 2 years <br />
              Play Group – Preschool program for age 2 – 3 years <br />
              Nursery – Preschool program for age 3 – 4 years <br />
              LC Junior – Preschool program for age 4 – 5 years <br />
              LC Senior – Preschool program for age 5 – 6 years <br />

            </Accordion.Body>
          </Accordion.Item>

          <Accordion.Item eventKey="1" className="accordion-item">
            <Accordion.Header> Why should I choose Little Champs Gurukulam?</Accordion.Header>
            <Accordion.Body>
              "<b>Little Champs Gurukulam </b>is an inspiring and ultra-modern preschool and play station for you child. Your child gets international quality of education with Gurukul values amid a joyous ambience. The amazing blend of academics, technology and infrastructure not only delights but energises your kids to learn while playing. At LITTLE CHAMPS GURUKULAM a plethora of facilities have been offered for your child's growth, IT related aspects, play stations, and equally charming tools.
              Little Champs Gurukulam provides a challenging arts-integrated curriculum in a healthy, joyful and stress free environment.            </Accordion.Body>
          </Accordion.Item>

          <Accordion.Item eventKey="2" className="accordion-item">
            <Accordion.Header>What is the admission procedure at Little Champs Gurukulam?</Accordion.Header>
            <Accordion.Body>
              Parents can visit the branch and have a word with the principal/counselor. This would help them understand the facilities at our centre and experience the environment where we nurture young minds.            </Accordion.Body>
          </Accordion.Item>

          <Accordion.Item eventKey="3" className="accordion-item">
            <Accordion.Header>Does Little Champs Gurukulam admit children during mid-year in a preschool program?</Accordion.Header>
            <Accordion.Body>
              Yes, children can be admitted during mid-year for Toddlers, Playgroup and nursery.            </Accordion.Body>
          </Accordion.Item>

          <Accordion.Item eventKey="4" className="accordion-item">
            <Accordion.Header>Does my child have to be toilet trained?</Accordion.Header>
            <Accordion.Body>
              No, we have diaper changing facilities in every classroom.            </Accordion.Body>
          </Accordion.Item>
          <Accordion.Item eventKey="5" className="accordion-item">
            <Accordion.Header>What is the teacher-student ratio at Little Champs Gurukulam?</Accordion.Header>
            <Accordion.Body>
              We follow a student teacher ratio of 10:1                          </Accordion.Body>
          </Accordion.Item>
          <Accordion.Item eventKey="6" className="accordion-item">
            <Accordion.Header>What is the medium of instruction at Little Champs Gurukulam?</Accordion.Header>
            <Accordion.Body>
              Medium of instruction is English.
            </Accordion.Body>
          </Accordion.Item>
          <Accordion.Item eventKey="7" className="accordion-item">
            <Accordion.Header>Are there any interviews for admission process?</Accordion.Header>
            <Accordion.Body>
              No
            </Accordion.Body>
          </Accordion.Item>
          <Accordion.Item eventKey="8" className="accordion-item">
            <Accordion.Header>What are the safety and security at CMPS?</Accordion.Header>
            <Accordion.Body>
              <b>At Little Champs Gurukulam</b>, safety and security of our children is the top most priority. We have an exhaustive list on safety and security compliance measures which all our centres need to follow.
              These measures include school premises under CCTV surveillance, verification of staff, restricted entry into the school, teachers training on incident management, availability of fire extinguishers and first aid kit.
            </Accordion.Body>
          </Accordion.Item>
          <Accordion.Item eventKey="9" className="accordion-item">
            <Accordion.Header>What are your teacher’s qualifications?</Accordion.Header>
            <Accordion.Body>
              The teachers we recruit are qualified with degrees and are trained before embarking on the children role. Quality of teachers is not compromised at LCG.
            </Accordion.Body>
          </Accordion.Item>
          <Accordion.Item eventKey="10" className="accordion-item">
            <Accordion.Header>How will I know what kind of day my child had?</Accordion.Header>
            <Accordion.Body>
              Electronic notes are sent to parents on a daily basis.
              These daily notes include information such as: mood of child, amount of food/lunch child ate, books read, songs and music sang, diapering and potty schedule, activities, outdoor play time, etc…  Pictures and even videos are sent to parents!!
            </Accordion.Body>
          </Accordion.Item>
        </Accordion>

      </div>
    </div>
  );
};

export default FAQ;
