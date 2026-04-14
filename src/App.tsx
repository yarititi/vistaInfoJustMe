import React, { useState, useEffect } from 'react';
import './App.css';
import {
  Menu,
  X,
  Zap,
  Briefcase,
  Grid,
  FileText,
  Edit3,
  Send,
  ArrowUp
} from 'lucide-react';

// Import images
import heroImg from './assets/service5.png';
import service1Img from './assets/service1.png';
import service2Img from './assets/service2.png';
import service3Img from './assets/service3.png';
import service4Img from './assets/service4.png';
import cliente1Img from './assets/cliente1.png';
import cliente2Img from './assets/cliente2.png';
import cliente3Img from './assets/cliente3.png';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Smooth scroll active state tracker
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['inicio', 'servicios', 'informacion', 'contacto'];
      let current = 'inicio';

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          // if the section is comfortably in viewport
          if (rect.top <= 180 && rect.bottom >= 180) {
            current = section;
          }
        }
      }
      setActiveSection(current);
      
      // Header interaction
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setIsMenuOpen(false);
    setActiveSection(sectionId);
  };

  return (
    <div className="app-container">
      {/* Header */}
      <header className={`main-header ${isScrolled ? 'scrolled' : ''}`}>
        <a href="/" className="logo-section" onClick={(e) => { e.preventDefault(); window.location.href = '/'; }}>
          <div className="logo-icon">
            <svg viewBox="0 0 24 24" width="24" height="24" className="brand-logo"><path fill="white" d="M12 2L2 22h20L12 2z" /></svg>
          </div>
          <div className="logo-text">
            <span className="logo-title">JustMe</span>
            <span className="logo-subtitle">Belleza, vanidad y encanto</span>
          </div>
        </a>

        <nav className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
          <a href="/" className={activeSection === 'inicio' ? 'active' : ''} onClick={(e) => { e.preventDefault(); window.location.href = '/'; }}>Inicio</a>
          <a href="#servicios" className={activeSection === 'servicios' ? 'active' : ''} onClick={() => handleNavClick('servicios')}>Servicios</a>
          <a href="#contacto" className={activeSection === 'contacto' ? 'active' : ''} onClick={() => handleNavClick('contacto')}>Contacto</a>
        </nav>

        <div className="header-actions">
          <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section" id="inicio">
        <div className="hero-content">
          <h1 className="hero-title">
            Belleza a Domicilio
          </h1>
          <p className="hero-desc">
            Just Me es la aplicación que transforma tu experiencia de belleza, llevándola directamente a la comodidad de tu hogar.
          </p>
          <a href="#informacion" className="btn-primary">Comienza ahora</a>

          <div className="hero-badges">
            <div className="badge-item">
              <div className="badge-icon"><Zap size={18} /></div>
              <span>Comodidad y calidad</span>
            </div>
            <div className="badge-item">
              <div className="badge-icon"><Briefcase size={18} /></div>
              <span>Profesionales a tu servicio</span>
            </div>
            <div className="badge-item">
              <div className="badge-icon"><Grid size={18} /></div>
              <span>Variedad de tratamientos</span>
            </div>
          </div>
        </div>
        <div className="hero-image-wrapper">
          <img src={heroImg} alt="Modelo de Belleza" className="hero-img" />
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section" id="servicios">
        <div className="services-header">
          <h2 className="section-title">Nuestros servicios</h2>
          <p className="section-desc">
            Ofrecemos una amplia gama de tratamientos de belleza, incluyendo peluquería, barbería, manicura y más, adaptados a tus necesidades.
          </p>
        </div>

        <div className="services-grid-clean">
          <a href="#info-personalizada" className="service-clean-card">
            <img src={service1Img} alt="Atención personalizada" className="sc-img" />
            <div className="sc-content">
              <h3 className="sc-title">Atención personalizada</h3>
              <p className="sc-desc">Cada cliente es único. Nuestros profesionales se encargan de ofrecer un servicio personalizado que se adapte a tu estilo y preferencias.</p>
            </div>
          </a>

          <a href="#info-calidad" className="service-clean-card">
            <img src={service2Img} alt="Calidad garantizada" className="sc-img" />
            <div className="sc-content">
              <h3 className="sc-title">Calidad garantizada</h3>
              <p className="sc-desc">Utilizamos productos de alta calidad para asegurar que cada tratamiento se realice con el mejor estándar.</p>
            </div>
          </a>

          <a href="#info-asistencia" className="service-clean-card">
            <img src={service3Img} alt="Asistencia al cliente" className="sc-img" />
            <div className="sc-content">
              <h3 className="sc-title">Asistencia al cliente</h3>
              <p className="sc-desc">Nuestro equipo está siempre disponible para resolver tus dudas y garantizar que tu experiencia sea excepcional.</p>
            </div>
          </a>
        </div>
      </section>

      {/* Designed for you Section */}
      <section className="designed-section" id="informacion">
        <div className="designed-bg">
          <div className="designed-image">
            <img src={service4Img} alt="Diseñado para ti" />
          </div>
          <div className="designed-content">
            <h2 className="designed-title">Diseñado para ti</h2>
            <p className="designed-desc">
              Just Me es una aplicación intuitiva que conecta a los mejores profesionales de belleza con clientes que buscan comodidad y calidad. Descubre la diferencia.
            </p>

            <div className="designed-features">
              <div className="d-feature">
                <div className="df-icon"><Grid size={24} /></div>
                <span>Experiencia única</span>
              </div>
              <div className="d-feature">
                <div className="df-icon"><FileText size={24} /></div>
                <span>Acceso a los mejores expertos</span>
              </div>
              <div className="d-feature">
                <div className="df-icon"><Edit3 size={24} /></div>
                <span>Flexibilidad en tus horarios</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <h2 className="section-title centered">Lo que dicen nuestros usuarios</h2>
        <div className="testimonials-grid">

          <div className="testimonial-phone">
            <div className="phone-top-bar">
              <span className="dot"></span>
              <span className="dot"></span>
              <span className="dot"></span>
            </div>
            <div className="phone-content">
              <p className="phone-quote">"Una experiencia increíble, el estilista llegó a tiempo y el resultado fue espectacular. ¡Definitivamente volveré a usar Just Me!"</p>
              <h4 className="phone-author author-left">Laura Pérez,</h4>
            </div>
            <img src={cliente1Img} alt="Secador" className="floating-accessory acc-1" />
          </div>

          <div className="testimonial-phone">
            <div className="phone-top-bar">
              <span className="dot"></span>
              <span className="dot"></span>
              <span className="dot"></span>
            </div>
            <div className="phone-content">
              <p className="phone-quote">"Me encantó poder disfrutar de un corte de cabello sin salir de casa. Muy recomendados."</p>
              <h4 className="phone-author author-right">Carlos Gómez,</h4>
            </div>
            <img src={cliente2Img} alt="Cepillo" className="floating-accessory acc-2" />
          </div>

          <div className="testimonial-phone">
            <div className="phone-top-bar">
              <span className="dot"></span>
              <span className="dot"></span>
              <span className="dot"></span>
            </div>
            <div className="phone-content">
              <p className="phone-quote">"El servicio fue excepcional y muy profesional. Just Me ha cambiado la forma en la que veo mis citas de belleza."</p>
              <h4 className="phone-author author-right">Ana Torres,</h4>
            </div>
            <img src={cliente3Img} alt="Silla de Barbería" className="floating-accessory acc-3" />
          </div>

        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section" id="contacto">
        <div className="contact-container">
          <div className="contact-info">
            <h2 className="section-title">Encuentra tu estilo</h2>
            <p className="contact-desc">
              ¿Lista para tu próxima transformación? Déjanos tus datos o cuéntanos qué buscas, y nuestro equipo de profesionales se pondrá en contacto pronto para coordinar tu cita a domicilio.
            </p>
          </div>
          <form className="contact-form" onSubmit={(e) => { 
            e.preventDefault(); 
            alert("¡Mensaje enviado con éxito!"); 
            e.currentTarget.reset(); 
          }}>
            <div className="form-group">
              <label htmlFor="name">Nombre</label>
              <input type="text" id="name" placeholder="Tu nombre completo" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Correo Electrónico</label>
              <input type="email" id="email" placeholder="tucorreo@ejemplo.com" required />
            </div>
            <div className="form-group">
              <label htmlFor="message">Mensaje / Servicio deseado</label>
              <textarea id="message" rows={4} placeholder="Dinos qué tratamiento te interesa..." required></textarea>
            </div>
            <button type="submit" className="btn-primary form-btn">
              Enviar Mensaje <Send size={18} />
            </button>
          </form>
        </div>
      </section>

      {/* Footer Section */}
      <footer>
        <div className="footer-left">
          <div className="footer-logo">JustMe</div>
          <p className="footer-copy">© 2026 JustMe. Todos los derechos reservados.</p>
        </div>

        <div className="footer-links">
          <a href="#privacidad">Privacidad</a>
          <button className="link-btn" onClick={() => setIsModalOpen(true)}>Términos</button>
          <a href="#contacto">Contacto</a>
        </div>
      </footer>

      {/* Back to Top Button */}
      {isScrolled && (
        <button 
          className="back-to-top" 
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          aria-label="Volver arriba"
        >
          <ArrowUp size={24} />
        </button>
      )}

      {/* Terms & Conditions Modal */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setIsModalOpen(false)}>
              <X size={24} />
            </button>
            <h2 className="modal-title">Términos y Condiciones</h2>
            <div className="modal-body-scroll">
              <p>Al utilizar los servicios de JustMe, aceptas nuestros términos de servicio. Nuestro principal compromiso es asegurarte la mejor experiencia de confort y profesionalidad desde que agendas hasta que luces tu nuevo look.</p>

              <h3>1. Reservas y Cancelaciones</h3>
              <p>Para garantizar nuestra disponibilidad, las reservas deben procesarse con un mínimo de 12 horas de anticipación. Las cancelaciones aplican sin cargo si se realizan al menos 24 horas antes de la cita. Las citas canceladas después de este rango podrían incurrir en una pequeña tasa de cancelación del 20% para el profesional asignado.</p>

              <h3>2. Políticas de Servicio O Nombramiento</h3>
              <p>El cliente debe cerciorarse de disponer de un espacio con el alumbrado suficiente y acceso a conectores para las herramientas de nuestro personal. Nuestros expertos llegan con absoluta discreción y rigor higiénico para operar dentro del domicilio.</p>

              <h3>3. Pagos Seguros</h3>
              <p>Todos los pagos de servicios se administran de manera digital e inviolable. No manejamos efectivo directo. Puedes pagar de manera rápida usando tarjeta de crédito, débito o pasarelas seguras aprobadas en tu App JustMe.</p>

              <h3>4. Privacidad</h3>
              <p>JustMe se ampara en los derechos de privacidad. Cualquier imagen utilizada como portafolio tiene que tener consentimiento expreso firmado por ti; todo el manejo de tu dirección de domicilio se encripta para máxima resguardia.</p>
            </div>
            <button className="btn-primary modal-action-btn" onClick={() => setIsModalOpen(false)}>Acepto y Comprendo</button>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
