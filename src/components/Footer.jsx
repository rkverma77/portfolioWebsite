import React from 'react';
import { personalDetails } from '../data/portfolioData';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhoneAlt, FaMapMarkedAlt } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-box">
          <h3>Roshan's Portfolio</h3>
          <p>Thank you for visiting my personal portfolio website. Connect with me over socials.<br/><br/>Keep Rising 🚀</p>
        </div>

        <div className="footer-box">
          <h3>Quick Links</h3>
          <ul className="quick-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#education">Education</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#achievements">Achievements</a></li>
          </ul>
        </div>

        <div className="footer-box">
          <h3>Contact Info</h3>
          <div className="contact-details">
            <p><FaPhoneAlt className="footer-icon" /> {personalDetails.phone}</p>
            <p><FaEnvelope className="footer-icon" /> {personalDetails.email}</p>
            <p><FaMapMarkedAlt className="footer-icon" /> {personalDetails.location}</p>
          </div>
          
          <div className="footer-socials">
            <a href={personalDetails.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
            <a href={personalDetails.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
            <a href={`mailto:${personalDetails.email}`} aria-label="Email"><FaEnvelope /></a>
          </div>
        </div>
      </div>

      <div className="credit">
        <p>Designed with <span className="heart">❤</span> by <a href={personalDetails.socials.linkedin} target="_blank" rel="noreferrer">{personalDetails.name}</a></p>
      </div>
    </footer>
  );
};

export default Footer;
