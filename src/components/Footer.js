import React from 'react';
import { motion } from 'framer-motion';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <motion.div 
          className="footer-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          
          <div className="footer-section">
            <h3>Quick Links</h3>
            <nav className="footer-nav">
              <a href="#home">Home</a>
              <a href="#about">About</a>
              <a href="#skills">Skills</a>
              <a href="#projects">Projects</a>
              <a href="#contact">Contact</a>
            </nav>
          </div>
        </motion.div>
        <div className="footer-bottom">
          <p>&copy; {currentYear} Charles Rubambura. All rights reserved.</p>
          <p>Built with React and lots of ☕</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

