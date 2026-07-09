import React from 'react';
import { motion } from 'framer-motion';
import { achievements } from '../data/portfolioData';
import { FaTrophy } from 'react-icons/fa';
import './Achievements.css';

const Achievements = () => {
  return (
    <section id="achievements" className="achievements">
      <h2 className="section-heading">
        <FaTrophy style={{ marginRight: '10px' }} />
        My <span>Achievements</span>
      </h2>

      <div className="achievements-grid">
        {achievements.map((achievement, index) => (
          <motion.div 
            key={index}
            className="achievement-card glass"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true, margin: "-50px" }}
          >
            <div className="achievement-icon">
              <FaTrophy />
            </div>
            <div className="achievement-content">
              <h3>{achievement.title}</h3>
              <p>{achievement.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Achievements;
