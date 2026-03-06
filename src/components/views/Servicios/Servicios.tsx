import './Servicios.css';

const Servicios = () => {
  const servicios = [
    {
      title: 'Exposiciones',
      description: 'Curación y montaje de exposiciones temporales y permanentes'
    },
    {
      title: 'Asesoría',
      description: 'Consultoría para coleccionistas y nuevos compradores de arte'
    },
    {
      title: 'Eventos',
      description: 'Organización de vernissages y eventos culturales exclusivos'
    }
  ];

  return (
    <section id="servicios" className="servicios">
      <div className="servicios-content">
        <h2 className="section-title">Servicios</h2>
        <div className="servicios-grid">
          {servicios.map((servicio, index) => (
            <div key={index} className="servicio-card">
              <h3>{servicio.title}</h3>
              <p>{servicio.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Servicios;
