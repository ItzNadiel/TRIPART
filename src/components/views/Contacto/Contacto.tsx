import './Contacto.css';

const Contacto = () => {
  return (
    <section id="contacto" className="contacto">
      <div className="contacto-container">
        <div className="contacto-image">
          <img 
            src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&q=80" 
            alt="Arte Contacto" 
          />
        </div>
        <div className="contacto-content">
          <h2 className="contacto-title">Contacto</h2>
          <p className="contacto-intro">
            ¿Preguntas, comentarios, inquietudes? ¿Deseas adquirir alguna obra? ¿Quieres trabajar con nosotros? 
            Puedes contactarnos a través de los siguientes medios. ¡Saludos!
          </p>
          <div className="contacto-info">
            <div className="contacto-item">
              <h3>Email</h3>
              <a href="mailto:info@tripart.com">info@tripart.com</a>
            </div>
            <div className="contacto-item">
              <h3>Teléfono</h3>
              <a href="tel:+34000000000">+34 000 000 000</a>
            </div>
            <div className="contacto-item">
              <h3>Ubicación</h3>
              <p>Madrid, España</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contacto;
