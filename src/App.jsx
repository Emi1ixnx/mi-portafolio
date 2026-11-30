import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Proyectos from './components/Proyectos'
import SobreMi from './components/SobreMi'
import Habilidades from './components/Habilidades'

function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Hero />
        <SobreMi />
        <Proyectos />
        <Habilidades />
      </main>
    </>
  )
}

export default App