import './Galeria.css';

const Galeria = () => {
  const obras = [
    {
      id: 1,
      title: 'Abstracción I',
      year: '2024',
      image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&q=80'
    },
    {
      id: 2,
      title: 'Composición Urbana',
      year: '2024',
      image: 'https://images.unsplash.com/photo-1549887534-1541e9326642?w=800&q=80'
    },
    {
      id: 3,
      title: 'Naturaleza Muerta',
      year: '2023',
      image: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=800&q=80'
    },
    {
      id: 4,
      title: 'Expresión',
      year: '2023',
      image: 'https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=800&q=80'
    },
    {
      id: 5,
      title: 'Geometría',
      year: '2024',
      image: 'https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=800&q=80'
    },
    {
      id: 6,
      title: 'Luz y Sombra',
      year: '2023',
      image: 'https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?w=800&q=80'
    },
    {
      id: 7,
      title: 'Movimiento',
      year: '2024',
      image: 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=800&q=80'
    },
    {
      id: 8,
      title: 'Serenidad',
      year: '2023',
      image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&q=80'
    },
    {
      id: 9,
      title: 'Contraste',
      year: '2024',
      image: 'https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=800&q=80'
    },
    {
      id: 10,
      title: 'Textura',
      year: '2023',
      image: 'https://images.unsplash.com/photo-1582561833938-3b270a2d9c4f?w=800&q=80'
    },
    {
      id: 11,
      title: 'Armonía',
      year: '2024',
      image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&q=80'
    },
    {
      id: 12,
      title: 'Reflexión',
      year: '2023',
      image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&q=80'
    }
  ];

  return (
    <section id="galeria" className="galeria">
      <div className="galeria-content">
        <h2 className="section-title">Galería</h2>
        <div className="galeria-grid">
          {obras.map((obra) => (
            <div key={obra.id} className="obra-card">
              <div className="obra-image-wrapper">
                <img src={obra.image} alt={obra.title} loading="lazy" />
                <div className="obra-overlay">
                  <div className="obra-info">
                    <h3>{obra.title}</h3>
                    <p>{obra.year}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Galeria;
