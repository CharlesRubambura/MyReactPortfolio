import React, { useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear status message when user starts typing
    if (status.message) {
      setStatus({ type: '', message: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus({ type: '', message: '' });

    // Utiliser directement mailto pour éviter les problèmes de redirection
    setTimeout(() => {
      handleMailtoFallback();
      setIsLoading(false);
    }, 500); // Petit délai pour l'effet visuel
  };

  const handleMailtoFallback = () => {
    const subject = encodeURIComponent(`Message de ${formData.name} depuis votre portfolio`);
    const body = encodeURIComponent(
      `Nom: ${formData.name}\n` +
      `Email: ${formData.email}\n\n` +
      `Message:\n${formData.message}\n\n` +
      `---\nEnvoyé depuis votre portfolio`
    );
    
    const mailtoLink = `mailto:rubamburacharles9@gmail.com?subject=${subject}&body=${body}`;
    window.open(mailtoLink, '_blank');
    
    setStatus({ 
      type: 'success', 
      message: 'Votre client email s\'est ouvert. Veuillez envoyer le message depuis votre client email.' 
    });
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Contact
        </motion.h2>
        <motion.div 
          className="contact-content"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="contact-info">
            <h3>Travaillons ensemble</h3>
            <p>Je suis toujours intéressé par de nouvelles opportunités et collaborations. N'hésitez pas à me contacter pour discuter de votre projet.</p>
            <div className="contact-details">
              <div className="contact-item">
                <span className="icon">📧</span>
                <span>rubamburacharles9@gmail.com</span>
              </div>
              <div className="contact-item">
                <span className="icon">📱</span>
                <span>+243977560992</span>
              </div>
              
              <div className="social-links">
                <a href="https://www.linkedin.com/in/charles-rubambura" target="_blank" rel="noopener noreferrer" className="social-link">
                  <span className="icon">💼</span>
                  <span>LinkedIn</span>
                </a>
                <a href="https://www.facebook.com/carlos-shasha-rubambura" target="_blank" rel="noopener noreferrer" className="social-link">
                  <span className="icon">📘</span>
                  <span>Facebook</span>
                </a>
                <a href="mailto:rubamburacharles9@gmail.com" className="social-link">
                  <span className="icon">✉️</span>
                  <span>Gmail</span>
                </a>
              </div>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            {status.message && (
              <motion.div 
                className={`status-message ${status.type}`}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                {status.message}
              </motion.div>
            )}
            <div className="form-group">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Votre nom complet"
                required
                disabled={isLoading}
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Votre adresse email"
                required
                disabled={isLoading}
              />
            </div>
            <div className="form-group">
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Décrivez votre projet ou vos besoins..."
                rows="5"
                required
                disabled={isLoading}
              ></textarea>
            </div>
            <motion.button 
              type="submit"
              className={`btn btn-primary ${isLoading ? 'loading' : ''}`}
              whileHover={!isLoading ? { scale: 1.02 } : {}}
              whileTap={!isLoading ? { scale: 0.98 } : {}}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <span className="loading-spinner"></span>
                  Envoi en cours...
                </>
              ) : (
                <>
                  <span>Envoyer le message</span>
                  <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M15.854.146a.5.5 0 0 1 .11.54L13.026 8.74a.5.5 0 0 1-.708.12L7 5.5 2.5 9.5a.5.5 0 0 1-.708-.708L6.5 4.086a.5.5 0 0 1 .354-.146H15a.5.5 0 0 1 .854.146z"/>
                  </svg>
                </>
              )}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;

