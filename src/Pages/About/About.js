import React from 'react';
import './About.css';

function About() {
  return (
    <div className="about-container">
      <h1 className="h1_about">Acerca de Nosotros</h1>
      <p className="about-text">
        En <strong>Jardinería</strong>, compartimos una profunda pasión por la naturaleza y el arte de crear jardines vibrantes y saludables. Con años de experiencia en diseño, mantenimiento y cuidado de todo tipo de espacios verdes, nos dedicamos a transformar tu jardín en un refugio natural.
        <br /><br />
        Utilizamos prácticas sostenibles y productos de alta calidad para asegurar que cada planta florezca en su máximo esplendor. Ya sea un jardín ornamental, un huerto urbano o simplemente embellecer tu espacio, estamos aquí para dar vida a tus ideas.
      </p>

      <h2 className="about-subheading">Nuestra Misión</h2>
      <p className="about-text">
        En <strong>[nombre de la empresa]</strong>, nuestra misión es acercar la naturaleza a tu hogar, creando espacios verdes que no solo embellecen el entorno, sino que también contribuyen al bienestar y la sostenibilidad. Creemos que un jardín bien cuidado es un refugio personal y una extensión de nuestro respeto por el medio ambiente.
      </p>

      <h2 className="about-subheading">Nuestro Compromiso</h2>
      <p className="about-text">
        Nos distinguimos por nuestro firme compromiso con la calidad y satisfacción de nuestros clientes. Cada jardín tiene su propia personalidad, y nuestro objetivo es realzar su belleza única a través de un cuidado meticuloso. Contamos con un equipo de expertos en paisajismo y botánica, quienes te guiarán en cada etapa, desde la planificación hasta el mantenimiento a largo plazo, siempre promoviendo prácticas sostenibles.
      </p>
    </div>
  );
}

export default About;
