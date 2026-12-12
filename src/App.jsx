import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Proyectos from './components/Proyectos'
import SobreMi from './components/SobreMi'
import Habilidades from './components/Habilidades'
import Contacto from './components/Contacto'

function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Hero />
        <SobreMi />
        <Proyectos />
        <Contacto />
        <Habilidades />
      </main>
    </>
  )
}

export default App