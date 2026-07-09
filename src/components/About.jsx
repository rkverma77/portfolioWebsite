import React from 'react';
import { motion } from 'framer-motion';
import { personalDetails } from '../data/portfolioData';
import './About.css';
import { FaUserAlt, FaChevronRight } from 'react-icons/fa';

const About = () => {
  return (
    <section id="about" className="about">
      <h2 className="section-heading">
        <FaUserAlt style={{ marginRight: '10px' }} />
        About <span>Me</span>
      </h2>

      <div className="about-content-wrapper">
        <motion.div 
          className="about-image glass"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {/* Using a placeholder avatar since we don't have a specific image */}
          <img src={`https://ui-avatars.com/api/?name=${personalDetails.name.replace(' ', '+')}&size=300&background=6C63FF&color=fff&bold=true`} alt={personalDetails.name} />
        </motion.div>

        <motion.div 
          className="about-text glass"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3>I'm {personalDetails.name.split(' ')[0]}</h3>
          <span className="tag">{personalDetails.title}</span>
          
          <p>{personalDetails.about}</p>
          
          <div className="contact-info">
            <div className="info-box">
              <span className="label">Email:</span>
              <span className="value">{personalDetails.email}</span>
            </div>
            <div className="info-box">
              <span className="label">Location:</span>
              <span className="value">{personalDetails.location}</span>
            </div>
          </div>
          
          <div className="resume-btn-container">
            <a href="/resume.pdf" target="_blank" rel="noreferrer" className="btn-primary">
              <span>Resume</span>
              <FaChevronRight className="icon-right" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
