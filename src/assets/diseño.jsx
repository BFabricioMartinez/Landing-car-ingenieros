import React, { useState, useEffect } from 'react';
import { Camera, CheckCircle, FileText, Briefcase, MapPin, Phone, Mail, ArrowRight, Shield, Award, Clock, Users, MessageCircle, Send } from 'lucide-react';

const CarIngenierosLanding = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    mensaje: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí iría la lógica de envío del formulario
    console.log('Formulario enviado:', formData);
    alert('¡Gracias por tu consulta! Te contactaremos pronto.');
    setFormData({ nombre: '', email: '', telefono: '', mensaje: '' });
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      // Detect active section
      const sections = document.querySelectorAll('section[id]');
      let current = '';
      
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop - 200) {
          current = section.getAttribute('id');
        }
      });
      
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Animation on scroll observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.fade-up, .fade-left, .fade-right').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const servicios = [
    {
      icon: <FileText size={32} />,
      title: 'Catastro y Planos',
      items: [
        'Búsqueda catastral',
        'Elaboración de planos',
        'Declaratoria de fábrica',
        'Levantamiento topográfico',
        'Memoria descriptiva'
      ]
    },
    {
      icon: <Briefcase size={32} />,
      title: 'Regularización y Registro',
      items: [
        'Independización de predios',
        'Prescripción adquisitiva de dominio',
        'Rectificación de áreas',
        'Registro de predios',
        'Subdivisión de lotes'
      ]
    },
    {
      icon: <CheckCircle size={32} />,
      title: 'Trámites Legales',
      items: [
        'Licencia de edificación',
        'Sucesión intestada',
        'Asesoría legal predial',
        'Gestión documental',
        'Representación técnica'
      ]
    }
  ];

  const beneficios = [
    {
      icon: <Award size={40} />,
      title: 'Experiencia comprobada',
      description: 'Contamos con experiencia formalizando propiedades en Cajamarca. Conocemos cada procedimiento y requisito.'
    },
    {
      icon: <Shield size={40} />,
      title: 'Asesoría integral',
      description: 'Te acompañamos desde la evaluación inicial hasta la inscripción registral completa.'
    },
    {
      icon: <Clock size={40} />,
      title: 'Transparencia total',
      description: 'Costos claros desde el inicio. Te mantenemos informado del avance en todo momento.'
    },
    {
      icon: <Users size={40} />,
      title: 'Resultados garantizados',
      description: 'Trabajamos hasta obtener tu título de propiedad inscrito correctamente.'
    }
  ];



  return (
    <div className="landing-container">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700;800&family=Playfair+Display:wght@700;900&display=swap');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        :root {
          --azul-oscuro: #0a2540;
          --azul-principal: #1a4d7a;
          --amarillo: #fbbf24;
          --amarillo-claro: #fcd34d;
          --gris-claro: #f8fafc;
          --gris-medio: #64748b;
          --texto: #1e293b;
        }

        body {
          font-family: 'Poppins', sans-serif;
          color: var(--texto);
          line-height: 1.6;
          overflow-x: hidden;
        }

        .landing-container {
          width: 100%;
          overflow-x: hidden;
        }

        /* HEADER */
        header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          background: transparent;
        }

        header.scrolled {
          background: rgba(10, 37, 64, 0.95);
          backdrop-filter: blur(12px);
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
        }

        .header-content {
          max-width: 1400px;
          margin: 0 auto;
          padding: 1.2rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          font-size: 1.6rem;
          font-weight: 800;
          color: white;
          letter-spacing: 1px;
        }

        .logo span {
          color: var(--amarillo);
        }

        .header-contact {
          display: flex;
          gap: 2rem;
          align-items: center;
        }

        .header-contact a {
          color: white;
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.95rem;
          transition: color 0.3s;
        }

        .header-contact a:hover {
          color: var(--amarillo);
        }

        /* HERO SECTION */
        .hero {
          position: relative;
          height: 100vh;
          display: flex;
          align-items: center;
          background: linear-gradient(135deg, var(--azul-oscuro) 0%, var(--azul-principal) 100%);
          overflow: hidden;
        }

        .hero::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: 
            linear-gradient(135deg, rgba(10, 37, 64, 0.9) 0%, rgba(26, 77, 122, 0.8) 100%),
            url('data:image/svg+xml,<svg width="100" height="100" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="grid" width="100" height="100" patternUnits="userSpaceOnUse"><path d="M 100 0 L 0 0 0 100" fill="none" stroke="rgba(255,255,255,0.05)" stroke-width="1"/></pattern></defs><rect width="100%" height="100%" fill="url(%23grid)"/></svg>');
          z-index: 1;
        }

        /* ESPACIO PARA IMAGEN DE FONDO */
        .hero-background {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-image: url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070');
          background-size: cover;
          background-position: center;
          opacity: 0.15;
          z-index: 0;
        }

        .hero-content {
          position: relative;
          z-index: 2;
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 2rem;
          width: 100%;
        }

        .hero-text {
          max-width: 800px;
          animation: fadeInUp 1s ease-out;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .hero-label {
          display: inline-block;
          background: rgba(251, 191, 36, 0.2);
          color: var(--amarillo);
          padding: 0.5rem 1.5rem;
          border-radius: 50px;
          font-size: 0.9rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
          border: 1px solid rgba(251, 191, 36, 0.3);
          animation: fadeInUp 1s ease-out 0.2s backwards;
        }

        .hero h1 {
          font-family: 'Playfair Display', serif;
          font-size: 4rem;
          font-weight: 900;
          color: white;
          line-height: 1.15;
          margin-bottom: 1.5rem;
          animation: fadeInUp 1s ease-out 0.4s backwards;
        }

        .hero h1 .highlight {
          color: var(--amarillo);
          position: relative;
          display: inline-block;
        }

        .hero-subtitle {
          font-size: 1.4rem;
          color: rgba(255, 255, 255, 0.9);
          margin-bottom: 1rem;
          font-weight: 300;
          animation: fadeInUp 1s ease-out 0.6s backwards;
        }

        .hero-location {
          font-size: 1.1rem;
          color: rgba(255, 255, 255, 0.7);
          margin-bottom: 2.5rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          animation: fadeInUp 1s ease-out 0.8s backwards;
        }

        .cta-buttons {
          display: flex;
          gap: 1.5rem;
          animation: fadeInUp 1s ease-out 1s backwards;
        }

        .btn-primary {
          background: var(--amarillo);
          color: var(--azul-oscuro);
          padding: 1.2rem 3rem;
          font-size: 1.1rem;
          font-weight: 700;
          border: none;
          border-radius: 50px;
          cursor: pointer;
          transition: all 0.3s;
          display: flex;
          align-items: center;
          gap: 0.7rem;
          box-shadow: 0 10px 30px rgba(251, 191, 36, 0.3);
        }

        .btn-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 40px rgba(251, 191, 36, 0.4);
          background: var(--amarillo-claro);
        }

        .btn-secondary {
          background: transparent;
          color: white;
          padding: 1.2rem 3rem;
          font-size: 1.1rem;
          font-weight: 600;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-radius: 50px;
          cursor: pointer;
          transition: all 0.3s;
        }

        .btn-secondary:hover {
          border-color: var(--amarillo);
          color: var(--amarillo);
          transform: translateY(-3px);
        }

        /* FLOATING STATS */
        .hero-stats {
          position: absolute;
          bottom: 4rem;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 4rem;
          animation: fadeInUp 1s ease-out 1.2s backwards;
        }

        .stat-item {
          text-align: center;
          color: white;
        }

        .stat-number {
          font-size: 3rem;
          font-weight: 800;
          color: var(--amarillo);
          line-height: 1;
        }

        .stat-label {
          font-size: 0.9rem;
          opacity: 0.8;
          margin-top: 0.5rem;
        }

        /* ANIMATIONS ON SCROLL */
        .fade-up, .fade-left, .fade-right {
          opacity: 0;
          transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .fade-up {
          transform: translateY(50px);
        }

        .fade-left {
          transform: translateX(-50px);
        }

        .fade-right {
          transform: translateX(50px);
        }

        .fade-up.animate-in,
        .fade-left.animate-in,
        .fade-right.animate-in {
          opacity: 1;
          transform: translate(0, 0);
        }

        /* SERVICIOS */
        .servicios {
          padding: 8rem 2rem;
          background: white;
          position: relative;
        }

        .servicios::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 200px;
          background: linear-gradient(to bottom, var(--gris-claro), transparent);
        }

        .section-container {
          max-width: 1400px;
          margin: 0 auto;
          position: relative;
        }

        .section-header {
          text-align: center;
          margin-bottom: 5rem;
        }

        .section-label {
          color: var(--amarillo);
          font-weight: 700;
          font-size: 0.95rem;
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-bottom: 1rem;
        }

        .section-title {
          font-family: 'Playfair Display', serif;
          font-size: 3rem;
          font-weight: 900;
          color: var(--azul-oscuro);
          margin-bottom: 1rem;
        }

        .section-description {
          font-size: 1.2rem;
          color: var(--gris-medio);
          max-width: 700px;
          margin: 0 auto;
        }

        .servicios-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2.5rem;
        }

        .servicio-card {
          background: white;
          padding: 3rem;
          border-radius: 20px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.06);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }

        .servicio-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 5px;
          background: linear-gradient(90deg, var(--amarillo), var(--amarillo-claro));
          transform: scaleX(0);
          transition: transform 0.4s;
        }

        .servicio-card:hover::before {
          transform: scaleX(1);
        }

        .servicio-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.12);
        }

        .servicio-icon {
          width: 70px;
          height: 70px;
          background: linear-gradient(135deg, var(--amarillo), var(--amarillo-claro));
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 2rem;
          color: white;
        }

        .servicio-card h3 {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--azul-oscuro);
          margin-bottom: 1.5rem;
        }

        .servicio-card ul {
          list-style: none;
        }

        .servicio-card li {
          padding: 0.7rem 0;
          color: var(--gris-medio);
          display: flex;
          align-items: center;
          gap: 0.7rem;
          font-size: 1rem;
        }

        .servicio-card li::before {
          content: '→';
          color: var(--amarillo);
          font-weight: bold;
          font-size: 1.2rem;
        }

        /* BENEFICIOS */
        .beneficios {
          padding: 8rem 2rem;
          background: var(--azul-oscuro);
          position: relative;
          overflow: hidden;
        }

        .beneficios::before {
          content: '';
          position: absolute;
          top: -50%;
          right: -20%;
          width: 800px;
          height: 800px;
          background: radial-gradient(circle, rgba(251, 191, 36, 0.1) 0%, transparent 70%);
          border-radius: 50%;
        }

        .beneficios .section-label {
          color: var(--amarillo);
        }

        .beneficios .section-title {
          color: white;
        }

        .beneficios .section-description {
          color: rgba(255, 255, 255, 0.7);
        }

        .beneficios-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 3rem;
          position: relative;
        }

        .beneficio-card {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          padding: 2.5rem;
          border-radius: 20px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          transition: all 0.4s;
        }

        .beneficio-card:hover {
          background: rgba(255, 255, 255, 0.08);
          transform: translateX(10px);
        }

        .beneficio-icon {
          width: 70px;
          height: 70px;
          background: linear-gradient(135deg, var(--amarillo), var(--amarillo-claro));
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.5rem;
          color: var(--azul-oscuro);
        }

        .beneficio-card h3 {
          font-size: 1.5rem;
          font-weight: 700;
          color: white;
          margin-bottom: 1rem;
        }

        .beneficio-card p {
          color: rgba(255, 255, 255, 0.8);
          line-height: 1.7;
        }

        /* CTA FINAL */
        .cta-final {
          padding: 8rem 2rem;
          background: var(--azul-principal);
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .cta-final::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url('data:image/svg+xml,<svg width="100" height="100" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="rgba(255,255,255,0.1)"/></pattern></defs><rect width="100%" height="100%" fill="url(%23dots)"/></svg>');
        }

        .cta-content {
          max-width: 900px;
          margin: 0 auto;
          position: relative;
          z-index: 1;
        }

        .cta-content h2 {
          font-family: 'Playfair Display', serif;
          font-size: 3.5rem;
          color: white;
          margin-bottom: 1rem;
          font-weight: 900;
        }

        .cta-tagline {
          font-size: 1.5rem;
          color: var(--amarillo);
          font-weight: 600;
          font-style: italic;
          margin-bottom: 3rem;
        }

        /* FOOTER */
        footer {
          background: var(--azul-oscuro);
          color: white;
          padding: 4rem 2rem 2rem;
        }

        .footer-content {
          max-width: 1400px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: 3rem;
          margin-bottom: 3rem;
        }

        .footer-about h3 {
          color: var(--amarillo);
          font-size: 1.8rem;
          margin-bottom: 1rem;
          font-weight: 800;
        }

        .footer-about p {
          color: rgba(255, 255, 255, 0.7);
          line-height: 1.7;
        }

        .footer-section h4 {
          color: var(--amarillo);
          margin-bottom: 1.5rem;
          font-weight: 700;
        }

        .footer-section ul {
          list-style: none;
        }

        .footer-section li {
          margin-bottom: 0.8rem;
          color: rgba(255, 255, 255, 0.7);
        }

        .footer-bottom {
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          padding-top: 2rem;
          text-align: center;
          color: rgba(255, 255, 255, 0.5);
        }

        /* WHATSAPP FLOTANTE */
        .whatsapp-float {
          position: fixed;
          bottom: 30px;
          right: 30px;
          z-index: 999;
        }

        .whatsapp-button {
          width: 65px;
          height: 65px;
          background: #25D366;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 20px rgba(37, 211, 102, 0.4);
          cursor: pointer;
          transition: all 0.3s;
          border: none;
          animation: pulse-whatsapp 2s infinite;
        }

        @keyframes pulse-whatsapp {
          0%, 100% {
            transform: scale(1);
            box-shadow: 0 4px 20px rgba(37, 211, 102, 0.4);
          }
          50% {
            transform: scale(1.05);
            box-shadow: 0 6px 30px rgba(37, 211, 102, 0.6);
          }
        }

        .whatsapp-button:hover {
          transform: scale(1.1);
          box-shadow: 0 6px 30px rgba(37, 211, 102, 0.6);
        }

        .whatsapp-button svg {
          color: white;
          width: 35px;
          height: 35px;
        }

        /* FORMULARIO DE CONTACTO */
        .contacto-section {
          padding: 8rem 2rem;
          background: linear-gradient(135deg, var(--gris-claro) 0%, white 100%);
          position: relative;
        }

        .contacto-container {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 5rem;
          align-items: center;
        }

        .contacto-info h2 {
          font-family: 'Playfair Display', serif;
          font-size: 3rem;
          color: var(--azul-oscuro);
          margin-bottom: 1.5rem;
          font-weight: 900;
        }

        .contacto-info p {
          font-size: 1.2rem;
          color: var(--gris-medio);
          margin-bottom: 2.5rem;
          line-height: 1.7;
        }

        .contacto-detalles {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .contacto-item {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          padding: 1.5rem;
          background: white;
          border-radius: 12px;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
          transition: all 0.3s;
        }

        .contacto-item:hover {
          transform: translateX(10px);
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
        }

        .contacto-icon {
          width: 50px;
          height: 50px;
          background: linear-gradient(135deg, var(--amarillo), var(--amarillo-claro));
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          flex-shrink: 0;
        }

        .contacto-item-text {
          flex: 1;
        }

        .contacto-item-label {
          font-size: 0.85rem;
          color: var(--gris-medio);
          margin-bottom: 0.3rem;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .contacto-item-value {
          font-size: 1.1rem;
          color: var(--azul-oscuro);
          font-weight: 600;
        }

        .contacto-form {
          background: white;
          padding: 3rem;
          border-radius: 20px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-group label {
          display: block;
          margin-bottom: 0.5rem;
          color: var(--azul-oscuro);
          font-weight: 600;
          font-size: 0.95rem;
        }

        .form-group input,
        .form-group textarea {
          width: 100%;
          padding: 1rem 1.5rem;
          border: 2px solid #e2e8f0;
          border-radius: 12px;
          font-size: 1rem;
          font-family: 'Poppins', sans-serif;
          transition: all 0.3s;
          background: var(--gris-claro);
        }

        .form-group input:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: var(--amarillo);
          background: white;
          box-shadow: 0 0 0 4px rgba(251, 191, 36, 0.1);
        }

        .form-group textarea {
          min-height: 150px;
          resize: vertical;
        }

        .form-submit {
          width: 100%;
          background: linear-gradient(135deg, var(--amarillo), var(--amarillo-claro));
          color: var(--azul-oscuro);
          padding: 1.2rem 2rem;
          font-size: 1.1rem;
          font-weight: 700;
          border: none;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.7rem;
          box-shadow: 0 10px 30px rgba(251, 191, 36, 0.3);
        }

        .form-submit:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 40px rgba(251, 191, 36, 0.4);
        }

        /* RESPONSIVE */
        @media (max-width: 1200px) {
          .hero h1 {
            font-size: 3rem;
          }

          .servicios-grid {
            grid-template-columns: 1fr;
          }

          .beneficios-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 768px) {
          .hero {
            height: auto;
            min-height: 100vh;
            padding: 8rem 0 4rem;
          }

          .hero h1 {
            font-size: 2.5rem;
          }

          .cta-buttons {
            flex-direction: column;
          }

          .hero-stats {
            position: relative;
            bottom: 0;
            left: 0;
            transform: none;
            margin-top: 3rem;
            flex-direction: column;
            gap: 2rem;
          }

          .header-contact {
            display: none;
          }

          .footer-content {
            grid-template-columns: 1fr;
          }

          .section-title {
            font-size: 2rem;
          }

          .cta-content h2 {
            font-size: 2.5rem;
          }

          .contacto-container {
            grid-template-columns: 1fr;
            gap: 3rem;
          }

          .contacto-info h2 {
            font-size: 2rem;
          }

          .whatsapp-float {
            bottom: 20px;
            right: 20px;
          }

          .whatsapp-button {
            width: 60px;
            height: 60px;
          }

          .whatsapp-button svg {
            width: 30px;
            height: 30px;
          }
        }
      `}</style>

      {/* HEADER */}
      <header className={scrolled ? 'scrolled' : ''}>
        <div className="header-content">
          <div className="logo">
            <span>CAR</span> INGENIEROS
          </div>
          <div className="header-contact">
            <a href="tel:976487767">
              <Phone size={18} />
              976 487 767
            </a>
            <a href="mailto:car.ingenieros@gmail.com">
              <Mail size={18} />
              car.ingenieros@gmail.com
            </a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="hero" id="inicio">
        <div className="hero-background"></div>
        <div className="hero-content">
          <div className="hero-text">
            <span className="hero-label">🏛️ Ingeniería y Catastro</span>
            <h1>
              Saneamiento <span className="highlight">físico legal</span> de predios urbanos y rurales
            </h1>
            <p className="hero-subtitle">
              Asesoría profesional integral en regularización de propiedades
            </p>
            <p className="hero-location">
              <MapPin size={20} />
              Cajamarca – Predios urbanos y rurales
            </p>
            <div className="cta-buttons">
              <button className="btn-primary">
                Solicitar asesoría
                <ArrowRight size={20} />
              </button>
              <button className="btn-secondary">Conocer más</button>
            </div>
          </div>
        </div>
        
        <div className="hero-stats">
          <div className="stat-item">
            <div className="stat-number">10+</div>
            <div className="stat-label">Años de experiencia</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">500+</div>
            <div className="stat-label">Predios formalizados</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">100%</div>
            <div className="stat-label">Éxito garantizado</div>
          </div>
        </div>
      </section>

      {/* SERVICIOS */}
      <section className="servicios fade-up" id="servicios">
        <div className="section-container">
          <div className="section-header fade-up">
            <div className="section-label">Lo que hacemos</div>
            <h2 className="section-title">Nuestros Servicios</h2>
            <p className="section-description">
              Soluciones integrales para la formalización de tu propiedad
            </p>
          </div>

          <div className="servicios-grid">
            {servicios.map((servicio, index) => (
              <div 
                key={index} 
                className="servicio-card fade-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="servicio-icon">{servicio.icon}</div>
                <h3>{servicio.title}</h3>
                <ul>
                  {servicio.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFICIOS */}
      <section className="beneficios fade-up" id="beneficios">
        <div className="section-container">
          <div className="section-header fade-up">
            <div className="section-label">Nuestra propuesta</div>
            <h2 className="section-title">¿Por qué elegir CAR Ingenieros?</h2>
            <p className="section-description">
              Compromiso, experiencia y resultados garantizados
            </p>
          </div>

          <div className="beneficios-grid">
            {beneficios.map((beneficio, index) => (
              <div 
                key={index} 
                className="beneficio-card fade-left"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="beneficio-icon">{beneficio.icon}</div>
                <h3>{beneficio.title}</h3>
                <p>{beneficio.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESO */}

      {/* FORMULARIO DE CONTACTO */}
      <section className="contacto-section fade-up" id="contacto-form">
        <div className="contacto-container">
          <div className="contacto-info fade-left">
            <h2>¿Necesitas asesoría?</h2>
            <p>
              Contáctanos y recibe una consulta gratuita. Nuestro equipo de expertos está 
              listo para ayudarte a regularizar tu propiedad de manera rápida y segura.
            </p>

            <div className="contacto-detalles">
              <div className="contacto-item">
                <div className="contacto-icon">
                  <Phone size={24} />
                </div>
                <div className="contacto-item-text">
                  <div className="contacto-item-label">Teléfono</div>
                  <div className="contacto-item-value">976 487 767 / 970 474 271</div>
                </div>
              </div>

              <div className="contacto-item">
                <div className="contacto-icon">
                  <Mail size={24} />
                </div>
                <div className="contacto-item-text">
                  <div className="contacto-item-label">Email</div>
                  <div className="contacto-item-value">car.ingenieros@gmail.com</div>
                </div>
              </div>

              <div className="contacto-item">
                <div className="contacto-icon">
                  <MapPin size={24} />
                </div>
                <div className="contacto-item-text">
                  <div className="contacto-item-label">Ubicación</div>
                  <div className="contacto-item-value">Bungabillas N° 174, Cajamarca</div>
                </div>
              </div>
            </div>
          </div>

          <form className="contacto-form fade-right" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="nombre">Nombre completo *</label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                value={formData.nombre}
                onChange={handleInputChange}
                placeholder="Juan Pérez"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Correo electrónico *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="juan@ejemplo.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="telefono">Teléfono *</label>
              <input
                type="tel"
                id="telefono"
                name="telefono"
                value={formData.telefono}
                onChange={handleInputChange}
                placeholder="976 487 767"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="mensaje">Mensaje *</label>
              <textarea
                id="mensaje"
                name="mensaje"
                value={formData.mensaje}
                onChange={handleInputChange}
                placeholder="Cuéntanos sobre tu caso..."
                required
              ></textarea>
            </div>

            <button type="submit" className="form-submit">
              Enviar mensaje
              <Send size={20} />
            </button>
          </form>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="cta-final fade-up" id="contacto">
        <div className="cta-content">
          <h2>¿Listo para formalizar tu propiedad?</h2>
          <p className="cta-tagline">Ordenamos tu propiedad, aseguramos tu inversión</p>
          <button className="btn-primary">
            Contactar ahora
            <ArrowRight size={20} />
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-content">
          <div className="footer-about">
            <h3>CAR Ingenieros Asociados</h3>
            <p>
              Ingeniería y asesoría técnica al servicio de la formalización predial. 
              Especializados en saneamiento físico legal de predios urbanos y rurales en Cajamarca.
            </p>
          </div>

          <div className="footer-section">
            <h4>Servicios</h4>
            <ul>
              <li>Catastro y planos</li>
              <li>Regularización</li>
              <li>Trámites legales</li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contacto</h4>
            <ul>
              <li>📞 976 487 767</li>
              <li>📞 970 474 271</li>
              <li>✉️ car.ingenieros@gmail.com</li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Ubicación</h4>
            <ul>
              <li>📍 Bungabillas N° 174</li>
              <li>Cajamarca, Perú</li>
              <li>@CAR Ingenieros</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2025 CAR Ingenieros Asociados. Todos los derechos reservados.</p>
        </div>
      </footer>

      {/* BOTÓN FLOTANTE WHATSAPP */}
      <div className="whatsapp-float">
        <a 
          href="https://wa.me/51976487767?text=Hola,%20necesito%20información%20sobre%20saneamiento%20físico%20legal" 
          target="_blank" 
          rel="noopener noreferrer"
          className="whatsapp-button"
          aria-label="Contactar por WhatsApp"
        >
          <MessageCircle />
        </a>
      </div>
    </div>
  );
};

export default CarIngenierosLanding;