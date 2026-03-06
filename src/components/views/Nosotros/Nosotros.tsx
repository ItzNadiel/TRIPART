import './Nosotros.css';

const Nosotros = () => {
  const artistas = [
    {
      id: 1,
      nombre: 'Elena Martínez',
      especialidad: 'Arte Abstracto',
      descripcion: 'Artista contemporánea especializada en composiciones abstractas que exploran la relación entre color y emoción.',
      imagen: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80'
    },
    {
      id: 2,
      nombre: 'Carlos Ruiz',
      especialidad: 'Escultura Moderna',
      descripcion: 'Escultor que trabaja con materiales reciclados para crear piezas que cuestionan nuestra relación con el consumo.',
      imagen: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80'
    },
    {
      id: 3,
      nombre: 'Ana Torres',
      especialidad: 'Fotografía Artística',
      descripcion: 'Fotógrafa que captura la esencia de lo cotidiano transformándolo en momentos de belleza extraordinaria.',
      imagen: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80'
    }
  ];

  const handleArtistaClick = (artistaId: number) => {
    // Función placeholder para futuro filtrado de obras
    console.log(`Ver obras del artista ${artistaId}`);
  };

  return (
    <section id="nosotros" className="nosotros">
      <div className="nosotros-content">
        <h2 className="section-title">Nuestros Artistas</h2>
        <div className="artistas-grid">
          {artistas.map((artista) => (
            <div 
              key={artista.id} 
              className="artista-card"
              onClick={() => handleArtistaClick(artista.id)}
            >
              <div className="artista-image-wrapper">
                <img src={artista.imagen} alt={artista.nombre} />
              </div>
              <div className="artista-info">
                <h3>{artista.nombre}</h3>
                <p className="artista-especialidad">{artista.especialidad}</p>
                <p className="artista-descripcion">{artista.descripcion}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Nosotros;
