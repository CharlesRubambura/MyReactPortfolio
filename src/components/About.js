import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <motion.div 
          className="about-content"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2>À propos de moi</h2>
          <p>
            Je suis un développeur web passionné avec de l'expérience dans les technologies modernes. 
            J'aime créer des solutions innovantes et donner vie aux idées à travers le code.
          </p>
          <p>
            Mon parcours en développement a été guidé par la curiosité et le désir 
            d'apprendre continuellement et d'améliorer mes compétences.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

