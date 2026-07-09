import React from 'react';
import { motion } from 'framer-motion';
import { education } from '../data/portfolioData';
import { FaGraduationCap, FaUniversity } from 'react-icons/fa';
import './Education.css';

const Education = () => {
  return (
    <section id="education" className="education">
      <h2 className="section-heading">
        <FaGraduationCap style={{ marginRight: '10px' }} />
        My <span>Education</span>
      </h2>

      <div className="timeline">
        {education.map((edu, index) => (
          <motion.div 
            key={index} 
            className="timeline-item"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            viewport={{ once: true, margin: "-50px" }}
          >
            <div className="timeline-dot">
              <FaUniversity />
            </div>
            <div className="timeline-content glass">
              <span className="timeline-date">{edu.duration}</span>
              <h3>{edu.degree}</h3>
              <h4>{edu.institution}</h4>
              <p className="score">{edu.score}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Education;
