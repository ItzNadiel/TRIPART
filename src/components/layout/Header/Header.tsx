import { useState, useEffect, useRef } from 'react';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };

    if (isMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMenuOpen]);

  return (
    <header className="header" ref={menuRef}>
      <div className="header-content">
        <h1 className="logo">Tripart</h1>
        
        <button 
          className={`hamburger ${isMenuOpen ? 'active' : ''}`}
          onClick={toggleMenu}
          aria-label="Abrir menú"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      <nav className={`nav-menu ${isMenuOpen ? 'open' : ''}`}>
        <ul>
          <li><a href="#inicio" onClick={toggleMenu}>Inicio</a></li>
          <li><a href="#galeria" onClick={toggleMenu}>Galería</a></li>
          <li><a href="#nosotros" onClick={toggleMenu}>Nosotros</a></li>
          <li><a href="#servicios" onClick={toggleMenu}>Servicios</a></li>
          <li><a href="#contacto" onClick={toggleMenu}>Contacto</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
