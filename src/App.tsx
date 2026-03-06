import Header from './components/layout/Header/Header'
import Hero from './components/views/Hero/Hero'
import Galeria from './components/views/Galeria/Galeria'
import Nosotros from './components/views/Nosotros/Nosotros'
import Servicios from './components/views/Servicios/Servicios'
import Contacto from './components/views/Contacto/Contacto'
import Footer from './components/layout/Footer/Footer'
import './App.css'

function App() {
  return (
    <div className="app">
      <Header />
      <Hero />
      <Galeria />
      <Nosotros />
      <Servicios />
      <Contacto />
      <Footer />
    </div>
  )
}

export default App
